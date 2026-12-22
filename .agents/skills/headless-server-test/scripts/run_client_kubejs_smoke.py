#!/usr/bin/env python3
"""Automated offline client KubeJS verification for Create Delight Project Rebirth (CDPR).

Two layers:
  * Layer 1 -- fast static check of KubeJS scripts (illegal KubeJS 7 writes to
    read-only ``global`` plus ``node --check`` syntax validation for client scripts).
    Runs automatically before a launch unless ``--skip-static`` is passed, or alone
    with ``--static-only``.
  * Layer 2 -- isolated offline NeoForge client smoke test. Prepares a working
    directory (``--smoke-dir``) by linking ``mods/``, mirroring the KubeJS source
    tree from ``--source/kubejs``, copying instance configs/natives/log4j2.xml,
    clearing logs/crash-reports and creating an empty saves directory, then booting
    the client offline, waiting for KubeJS startup + client summaries and
    "Client resource reload complete!", cleaning up the full JVM process tree, and
    parsing/verifying the logs.

It never modifies the real ``--instance`` directory (saves, options.txt, logs, ...).
Run with ``--dry-run`` to validate the version JSONs, classpath, module path,
natives, assets and resolved argument list without creating/modifying ``--smoke-dir``
or launching Java.
"""

from __future__ import annotations

import argparse
import json
import os
import platform
import re
import shutil
import signal
import stat
import subprocess
import sys
import time
import traceback
from collections.abc import Mapping, Sequence
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

DEFAULT_MAX_MEMORY = 6144
DEFAULT_TIMEOUT = 240

WIDTH = 854
HEIGHT = 480

# Feature flags used when evaluating conditional version-JSON arguments/libraries.
# Only "has_custom_resolution" is enabled so that --width/--height are emitted from
# the base manifest; --width/--height are force-appended later if still missing.
# Demo-user and quick-play feature rules are intentionally left disabled.
DEFAULT_FEATURES: Mapping[str, bool] = {
    "is_demo_user": False,
    "has_custom_resolution": True,
    "has_quick_plays_support": False,
    "is_quick_play_singleplayer": False,
    "is_quick_play_multiplayer": False,
    "is_quick_play_realms": False,
}

COPY_DIR_NAMES = (
    "config",
    "defaultconfigs",
    "pack",
    "fancymenu_data",
    "resourcepacks",
    "shaderpacks",
)

STARTUP_SUMMARY_RE = re.compile(
    r"Loaded (\d+)/(\d+) KubeJS startup scripts .* with (\d+) errors and (\d+) warnings"
)
CLIENT_SUMMARY_RE = re.compile(
    r"Loaded (\d+)/(\d+) KubeJS client scripts .* with (\d+) errors and (\d+) warnings"
)
RELOAD_MARKER = "Client resource reload complete!"

PLACEHOLDER_RE = re.compile(r"\$\{([^}]+)\}")
SCOPE_RE = re.compile(r"kubejs|ponder|rhino|createdelightcore", re.IGNORECASE)
# Matches [ERROR], [FATAL], [main/ERROR], [Worker-Main-1/ERROR], etc.
ERROR_LEVEL_RE = re.compile(r"\[(?:[^\[\]]*/)?(?:ERROR|FATAL)\]")

JAVA_VERSION_RE = re.compile(r'version "([^"]+)"')

SMOKE_SENTINEL = ".cdpr-client-smoke"

# Static KubeJS 7 rules: top-level `global` is read-only.
# Assignments/updates to `global.<ident>` or `global[...]`; nested property writes
# (e.g. `global.OBJ.key = 1`), other objects' `.global` properties, and comparisons
# (`==`/`===`) are not flagged.
ASSIGN_OP_PATTERN = (
    r"(?:\|\|=|&&=|\?\?=|\*\*=|<<=|>>>=|>>=|[+\-*/%&|^]?=(?!=)|\+\+|--)"
)
GLOBAL_ASSIGN_RE = re.compile(
    r"(?<![A-Za-z0-9_$.])global\.[A-Za-z_$][A-Za-z0-9_$]*\s*" + ASSIGN_OP_PATTERN
)
GLOBAL_COMPUTED_ASSIGN_RE = re.compile(
    r"(?<![A-Za-z0-9_$.])global\[[^\]]+\]\s*" + ASSIGN_OP_PATTERN
)
GLOBAL_DELETE_RE = re.compile(
    r"(?<![A-Za-z0-9_$.])delete\s+global\s*"
    r"(?:\.[A-Za-z_$][A-Za-z0-9_$]*(?![A-Za-z0-9_$]|\s*\.)|\[[^\]]*\])"
)
GLOBAL_OBJECT_WRITE_RE = re.compile(
    r"\bObject\.(?:defineProperties|defineProperty|assign)\s*\(\s*global\s*,"
)
GLOBAL_REFLECT_SET_RE = re.compile(r"\bReflect\.set\s*\(\s*global\s*,")

GLOBAL_WRITE_PATTERNS: tuple[re.Pattern[str], ...] = (
    GLOBAL_ASSIGN_RE,
    GLOBAL_COMPUTED_ASSIGN_RE,
    GLOBAL_DELETE_RE,
    GLOBAL_OBJECT_WRITE_RE,
    GLOBAL_REFLECT_SET_RE,
)

REPARSE_POINT_ATTR = getattr(stat, "FILE_ATTRIBUTE_REPARSE_POINT", 0x400)


class SmokeError(RuntimeError):
    """Fatal setup/validation/launch error for the smoke test."""


# ---------------------------------------------------------------------------
# Platform / environment helpers
# ---------------------------------------------------------------------------

def detect_target_platform() -> tuple[str, str]:
    """Return (Minecraft OS name, normalized CPU arch) for the current host."""
    system = platform.system().lower()
    os_name = {"windows": "windows", "darwin": "osx", "linux": "linux"}.get(system, system or "windows")
    machine = platform.machine().lower()
    if machine in ("x86_64", "amd64", "x64"):
        arch = "x86_64"
    elif machine in ("arm64", "aarch64"):
        arch = "arm64"
    else:
        arch = machine or "x86_64"
    return os_name, arch


TARGET_OS_NAME, TARGET_OS_ARCH = detect_target_platform()

ARCH_ALIASES: Mapping[str, frozenset[str]] = {
    "x86_64": frozenset(("x86_64", "amd64", "x64")),
    "arm64": frozenset(("arm64", "aarch64")),
}
OS_DIR_TOKENS: Mapping[str, tuple[str, ...]] = {
    "windows": ("windows",),
    "linux": ("linux",),
    "osx": ("osx", "macos", "mac"),
}
ARCH_DIR_TOKENS: Mapping[str, tuple[str, ...]] = {
    "x86_64": ("x86_64", "amd64", "x64"),
    "arm64": ("arm64", "aarch64"),
}


def detect_default_source() -> Path | None:
    """Locate the CDPR source root from CWD or script ancestors."""
    candidates = [Path.cwd(), *Path.cwd().parents, *Path(__file__).resolve().parents]
    seen: set[Path] = set()
    for base in candidates:
        resolved = base.resolve()
        if resolved in seen:
            continue
        seen.add(resolved)
        if (resolved / "pack" / "pack.toml").is_file() and (resolved / "kubejs").is_dir():
            return resolved
    return None


def detect_java_major(java: str) -> int | None:
    """Return the Java major version reported by ``java -version``, if any."""
    try:
        proc = subprocess.run(
            [java, "-version"],
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            check=False,
            timeout=30,
        )
    except (OSError, subprocess.TimeoutExpired):
        return None
    text = proc.stdout.decode("utf-8", errors="replace") if proc.stdout else ""
    match = JAVA_VERSION_RE.search(text)
    if not match:
        return None
    version = match.group(1)
    parts = re.split(r"[._+\-]", version)
    if parts and parts[0] == "1" and len(parts) > 1:
        parts = parts[1:]
    if not parts:
        return None
    digits = re.match(r"\d+", parts[0])
    return int(digits.group(0)) if digits else None


def default_java_executable() -> str | None:
    """Pick a default Java executable: CDPR_JAVA21_BIN, Java 21 JAVA_HOME, or PATH."""
    env_java = os.environ.get("CDPR_JAVA21_BIN")
    if env_java:
        return env_java
    java_home = os.environ.get("JAVA_HOME")
    if java_home:
        exe_name = "java.exe" if os.name == "nt" else "java"
        candidate = os.path.join(java_home, "bin", exe_name)
        if os.path.isfile(candidate) and detect_java_major(candidate) == 21:
            return candidate
    return shutil.which("java")


def resolve_java_executable(raw: str) -> str:
    expanded = os.path.expanduser(raw)
    if os.path.isfile(expanded):
        return normalize_path(expanded)
    found = shutil.which(expanded)
    if found:
        return normalize_path(found)
    raise SmokeError(
        f"Java executable not found: {raw}. "
        "Set CDPR_JAVA21_BIN or pass --java pointing to a JDK 21 java executable."
    )


def ensure_java21(java: str) -> None:
    major = detect_java_major(java)
    if major != 21:
        actual = f"Java {major}" if major is not None else "an unknown Java version"
        raise SmokeError(
            f"{java} reports {actual}, but CDPR 1.21.1 requires Java 21. "
            "Set CDPR_JAVA21_BIN or pass --java pointing to a JDK 21 java executable."
        )


def find_version_json(instance: str) -> str:
    """Discover the client version JSON inside the instance directory."""
    instance_path = Path(instance)
    candidate = instance_path / f"{instance_path.name}.json"
    if candidate.is_file():
        return str(candidate)

    matches: list[Path] = []
    for path in sorted(instance_path.glob("*.json")):
        if not path.is_file():
            continue
        try:
            data = json.loads(path.read_text(encoding="utf-8-sig"))
        except (OSError, json.JSONDecodeError):
            continue
        if isinstance(data, dict) and "mainClass" in data:
            matches.append(path)

    if len(matches) == 1:
        return str(matches[0])
    if not matches:
        raise SmokeError(
            f"No version JSON found in {instance} (expected {instance_path.name}.json "
            "or a single *.json containing \"mainClass\"); pass --version-json explicitly."
        )
    listed = ", ".join(p.name for p in matches)
    raise SmokeError(
        f"Multiple candidate version JSONs found in {instance} ({listed}); "
        "pass --version-json explicitly."
    )


def find_natives_dir(instance: str) -> str:
    """Discover the natives-* directory inside the instance for this OS/arch."""
    instance_path = Path(instance)
    candidates = sorted(
        p
        for p in instance_path.iterdir()
        if p.is_dir() and p.name.lower().startswith("natives-")
    )
    if not candidates:
        raise SmokeError(
            f"No natives-* directory found in {instance}; pass --natives-dir explicitly."
        )

    os_tokens = OS_DIR_TOKENS.get(TARGET_OS_NAME, (TARGET_OS_NAME,))
    arch_tokens = ARCH_DIR_TOKENS.get(TARGET_OS_ARCH, (TARGET_OS_ARCH,))

    def _tokens(path: Path) -> list[str]:
        return path.name.lower().split("-")

    exact = [
        p
        for p in candidates
        if any(tok in _tokens(p) for tok in os_tokens)
        and any(tok in _tokens(p) for tok in arch_tokens)
    ]
    if len(exact) == 1:
        return str(exact[0])
    if len(exact) > 1:
        listed = ", ".join(p.name for p in exact)
        raise SmokeError(
            f"Multiple natives directories match {TARGET_OS_NAME}/{TARGET_OS_ARCH} in "
            f"{instance} ({listed}); pass --natives-dir explicitly."
        )

    os_matches = [p for p in candidates if any(tok in _tokens(p) for tok in os_tokens)]
    if len(os_matches) == 1:
        return str(os_matches[0])
    if len(os_matches) > 1:
        listed = ", ".join(p.name for p in os_matches)
        raise SmokeError(
            f"Multiple natives directories match {TARGET_OS_NAME} in {instance} "
            f"({listed}); pass --natives-dir explicitly."
        )

    if len(candidates) == 1:
        return str(candidates[0])
    listed = ", ".join(p.name for p in candidates)
    raise SmokeError(
        f"Could not select a natives directory for {TARGET_OS_NAME}/{TARGET_OS_ARCH} in "
        f"{instance} ({listed}); pass --natives-dir explicitly."
    )


# ---------------------------------------------------------------------------
# Small path / filesystem helpers (never traverse junctions/symlinks)
# ---------------------------------------------------------------------------

def normalize_path(path: str) -> str:
    return os.path.abspath(os.path.normpath(os.path.expanduser(str(path))))


def real_key(path: str) -> str:
    """Canonical comparison key that resolves junctions/symlinks and case."""
    return os.path.normcase(os.path.realpath(os.path.abspath(path)))


def path_is_within(child: str, parent: str) -> bool:
    child_key = real_key(child)
    parent_key = real_key(parent)
    return child_key == parent_key or child_key.startswith(parent_key + os.sep)


def is_reparse_or_symlink(path: str) -> bool:
    """True for junctions, directory/file symlinks, and other reparse points."""
    try:
        if os.path.islink(path):
            return True
        st = os.lstat(path)
    except OSError:
        return False
    return bool(getattr(st, "st_file_attributes", 0) & REPARSE_POINT_ATTR)


def _remove_link(path: str) -> None:
    """Remove only the link/junction entry itself (never its target contents)."""
    try:
        st = os.lstat(path)
    except FileNotFoundError:
        return
    is_dir_entry = stat.S_ISDIR(st.st_mode)
    first, second = (os.rmdir, os.unlink) if is_dir_entry else (os.unlink, os.rmdir)
    try:
        first(path)
        return
    except OSError:
        pass
    try:
        second(path)
        return
    except OSError as exc:
        raise SmokeError(f"Failed to remove link '{path}' safely: {exc}") from exc


def remove_path(path: str) -> None:
    """Delete a path inside the smoke dir without following junctions/symlinks.

    Reparse points (including junctions pointing at the real instance mods) are
    unlinked only; their target contents are never touched.
    """
    if not os.path.lexists(path):
        return
    if is_reparse_or_symlink(path):
        _remove_link(path)
        return
    if os.path.isdir(path):
        with os.scandir(path) as entries:
            children = list(entries)
        for entry in children:
            remove_path(entry.path)
        try:
            os.rmdir(path)
        except PermissionError:
            os.chmod(path, stat.S_IWRITE | stat.S_IREAD | stat.S_IEXEC)
            os.rmdir(path)
    else:
        try:
            os.unlink(path)
        except PermissionError:
            os.chmod(path, stat.S_IWRITE | stat.S_IREAD)
            os.unlink(path)


def ensure_junction(link_path: str, target_path: str) -> str:
    """Ensure link_path links to target_path (mklink /J on Windows, symlink on POSIX)."""
    if not os.path.isdir(target_path):
        raise SmokeError(f"Cannot create link: target directory not found: {target_path}")
    target_real = real_key(target_path)

    if os.path.lexists(link_path):
        if is_reparse_or_symlink(link_path):
            try:
                current_target = real_key(link_path)
            except OSError:
                current_target = ""
            if current_target == target_real and os.path.isdir(link_path):
                return "reused existing link"
            # Points elsewhere: remove only the link itself, never its target tree.
            _remove_link(link_path)
        else:
            if real_key(link_path) == target_real:
                raise SmokeError(
                    f"Refusing to remove '{link_path}': it resolves to the real target '{target_path}'"
                )
            # A plain copy inside the smoke dir; safe to remove recursively.
            remove_path(link_path)

    if os.name == "nt":
        cmd = ["cmd", "/c", "mklink", "/J", link_path, target_path]
        try:
            proc = subprocess.run(
                cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, check=False
            )
        except OSError as exc:
            raise SmokeError(
                f"Failed to run mklink for '{link_path}' -> '{target_path}': {exc}"
            ) from exc
        output = proc.stdout.decode("utf-8", errors="replace").strip() if proc.stdout else ""
        if proc.returncode != 0 or not os.path.isdir(link_path) or real_key(link_path) != target_real:
            raise SmokeError(
                f"Failed to create junction '{link_path}' -> '{target_path}' "
                f"(rc={proc.returncode}): {output or 'no output'}"
            )
        return "created via cmd /c mklink /J"

    try:
        os.symlink(target_path, link_path, target_is_directory=True)
    except OSError as exc:
        raise SmokeError(
            f"Failed to create symlink '{link_path}' -> '{target_path}': {exc}"
        ) from exc
    if not os.path.isdir(link_path) or real_key(link_path) != target_real:
        raise SmokeError(f"Created symlink '{link_path}' does not resolve to '{target_path}'")
    return "created via os.symlink"


def _find_robocopy() -> str | None:
    if os.name != "nt":
        return None
    found = shutil.which("robocopy")
    if found:
        return found
    system_root = os.environ.get("SystemRoot")
    if system_root:
        candidate = os.path.join(system_root, "System32", "robocopy.exe")
        if os.path.isfile(candidate):
            return candidate
    return None


def mirror_directory(src: str, dst: str) -> str:
    """Mirror directory src onto dst cleanly, never following links at dst."""
    if not os.path.isdir(src):
        raise SmokeError(f"Source directory not found: {src}")

    if os.path.lexists(dst):
        if is_reparse_or_symlink(dst) or not os.path.isdir(dst):
            remove_path(dst)
    os.makedirs(dst, exist_ok=True)

    robocopy_error: str | None = None
    robocopy = _find_robocopy()
    if robocopy:
        cmd = [
            robocopy,
            src,
            dst,
            "/MIR",
            "/NFL",
            "/NDL",
            "/NJH",
            "/NJS",
            "/NC",
            "/NS",
            "/XJ",
            "/R:2",
            "/W:1",
        ]
        try:
            proc = subprocess.run(
                cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, check=False
            )
            rc = proc.returncode
            if rc < 8:
                return f"robocopy /MIR (rc={rc})"
            output = proc.stdout.decode("utf-8", errors="replace").strip() if proc.stdout else ""
            robocopy_error = f"robocopy exit code {rc}: {output[-500:] if output else 'no output'}"
        except OSError as exc:
            robocopy_error = f"robocopy failed to start: {exc}"

    # Fallback (and default on POSIX): clean copy with Python's shutil.
    try:
        if os.path.lexists(dst):
            remove_path(dst)
        shutil.copytree(src, dst)
    except Exception as exc:  # noqa: BLE001 - report both failure causes
        detail = f" ({robocopy_error})" if robocopy_error else ""
        raise SmokeError(f"Failed to mirror '{src}' -> '{dst}'{detail}: {exc}") from exc
    return "shutil.copytree fallback" + (f" after {robocopy_error}" if robocopy_error else "")


def copy_file(src: str, dst: str) -> None:
    if not os.path.isfile(src):
        raise SmokeError(f"Source file not found: {src}")
    if os.path.lexists(dst):
        remove_path(dst)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    shutil.copy2(src, dst)


# ---------------------------------------------------------------------------
# Layer 1: static KubeJS checks
# ---------------------------------------------------------------------------

def strip_js_comments(text: str) -> str:
    """Sanitize JS source for static scanning while preserving line numbers.

    Replaces comments and string literal interiors ('...', "...", and template
    literal static parts) with spaces, keeping ``\\n`` unchanged so line numbers
    remain exact. Template ``${...}`` expressions stay visible as code.
    """
    out = list(text)
    length = len(text)
    i = 0
    quote: str | None = None
    in_template = False
    # Brace depth of each active template `${...}` expression.
    expr_brace_depths: list[int] = []

    while i < length:
        ch = text[i]

        if quote is not None:
            if ch == "\\":
                out[i] = " "
                if i + 1 < length:
                    if text[i + 1] != "\n":
                        out[i + 1] = " "
                    i += 2
                else:
                    i += 1
                continue
            if ch == "\n":
                quote = None
                i += 1
                continue
            out[i] = " "
            if ch == quote:
                quote = None
            i += 1
            continue

        if in_template:
            if ch == "\\":
                out[i] = " "
                if i + 1 < length:
                    if text[i + 1] != "\n":
                        out[i + 1] = " "
                    i += 2
                else:
                    i += 1
                continue
            if ch == "`":
                out[i] = " "
                in_template = False
                i += 1
                continue
            if ch == "$" and i + 1 < length and text[i + 1] == "{":
                out[i] = " "
                out[i + 1] = " "
                expr_brace_depths.append(0)
                in_template = False
                i += 2
                continue
            if ch != "\n":
                out[i] = " "
            i += 1
            continue

        if ch in ("'", '"'):
            out[i] = " "
            quote = ch
            i += 1
            continue
        if ch == "`":
            out[i] = " "
            in_template = True
            i += 1
            continue
        if ch == "/" and i + 1 < length and text[i + 1] == "/":
            out[i] = " "
            out[i + 1] = " "
            j = i + 2
            while j < length and text[j] != "\n":
                out[j] = " "
                j += 1
            i = j
            continue
        if ch == "/" and i + 1 < length and text[i + 1] == "*":
            out[i] = " "
            out[i + 1] = " "
            j = i + 2
            while j < length:
                if text[j] == "*" and j + 1 < length and text[j + 1] == "/":
                    out[j] = " "
                    out[j + 1] = " "
                    j += 2
                    break
                if text[j] != "\n":
                    out[j] = " "
                j += 1
            i = j
            continue

        if expr_brace_depths:
            if ch == "{":
                expr_brace_depths[-1] += 1
            elif ch == "}":
                if expr_brace_depths[-1] == 0:
                    out[i] = " "
                    expr_brace_depths.pop()
                    in_template = True
                    i += 1
                    continue
                expr_brace_depths[-1] -= 1
        i += 1
    return "".join(out)


def iter_kubejs_scripts(source: Path, subdir: str) -> list[Path]:
    root = source / "kubejs" / subdir
    if not root.is_dir():
        return []
    return sorted(path for path in root.rglob("*.js") if path.is_file())


def check_global_writes(source: Path) -> list[tuple[str, int, str]]:
    """Return (repo-relative path, line, snippet) for illegal global writes."""
    violations: list[tuple[str, int, str]] = []
    for subdir in ("client_scripts", "server_scripts"):
        for path in iter_kubejs_scripts(source, subdir):
            try:
                original = path.read_text(encoding="utf-8-sig", errors="replace")
            except OSError as exc:
                print(f"WARNING: could not read {path}: {exc}", file=sys.stderr)
                continue
            stripped = strip_js_comments(original)
            lines = original.split("\n")
            hit_lines: set[int] = set()
            for pattern in GLOBAL_WRITE_PATTERNS:
                for match in pattern.finditer(stripped):
                    line_no = stripped.count("\n", 0, match.start()) + 1
                    if line_no in hit_lines:
                        continue
                    hit_lines.add(line_no)
                    rel = path.relative_to(source).as_posix()
                    snippet = lines[line_no - 1].strip() if line_no <= len(lines) else ""
                    violations.append((rel, line_no, snippet))
    violations.sort(key=lambda item: (item[0], item[1]))
    return violations


def check_node_syntax(source: Path) -> int:
    """Run ``node --check`` on client scripts; return failure count."""
    scripts = iter_kubejs_scripts(source, "client_scripts")
    node = shutil.which("node")
    if node is None:
        print("node not found on PATH; skipped node --check JavaScript syntax check.")
        return 0
    if not scripts:
        print("node --check: no client scripts found to check.")
        return 0

    failures = 0
    for path in scripts:
        rel = path.relative_to(source).as_posix()
        try:
            proc = subprocess.run(
                [node, "--check", str(path)],
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                check=False,
                timeout=60,
            )
        except (OSError, subprocess.TimeoutExpired) as exc:
            failures += 1
            print(f"{rel}: node --check failed to run: {exc}")
            continue
        if proc.returncode != 0:
            failures += 1
            output = proc.stdout.decode("utf-8", errors="replace").strip() if proc.stdout else ""
            print(f"{rel}: node --check failed (rc={proc.returncode})")
            if output:
                for line in output.splitlines()[:5]:
                    print(f"{rel}: {line}")
    print(f"node --check: {len(scripts) - failures}/{len(scripts)} client scripts passed")
    return failures


def run_static_checks(source: Path) -> tuple[int, int]:
    """Run Layer 1 checks and print violations; return (global_violations, node_failures)."""
    print(f"=== LAYER 1: STATIC KUBEJS CHECK ({source}) ===")
    violations = check_global_writes(source)
    if violations:
        print(f"Illegal KubeJS 7 global write(s): {len(violations)}")
        for rel, line_no, snippet in violations:
            print(f"{rel}:{line_no}: {snippet}")
    else:
        print("Global-write violations: 0")
    node_failures = check_node_syntax(source)
    print(
        f"Static check summary: {len(violations)} global-write violation(s), "
        f"{node_failures} node --check failure(s)"
    )
    return len(violations), node_failures


# ---------------------------------------------------------------------------
# Version JSON rules / libraries / arguments
# ---------------------------------------------------------------------------

def _rule_matches(
    rule: Mapping[str, Any],
    features: Mapping[str, bool],
    os_name: str,
    os_arch: str,
    os_version: str,
) -> bool:
    os_cond = rule.get("os")
    if isinstance(os_cond, dict):
        name = os_cond.get("name")
        if name is not None and str(name).lower() != os_name:
            return False
        arch = os_cond.get("arch")
        if arch is not None:
            aliases = ARCH_ALIASES.get(os_arch, frozenset((os_arch,)))
            if str(arch).lower() not in aliases:
                return False
        version = os_cond.get("version")
        if version is not None:
            try:
                if re.fullmatch(str(version), os_version) is None:
                    return False
            except re.error:
                return False

    feature_cond = rule.get("features")
    if isinstance(feature_cond, dict):
        for feature, required in feature_cond.items():
            if bool(features.get(feature, False)) != bool(required):
                return False
    return True


def evaluate_rules(
    rules: Sequence[Mapping[str, Any]] | None,
    features: Mapping[str, bool] | None = None,
    *,
    os_name: str = TARGET_OS_NAME,
    os_arch: str = TARGET_OS_ARCH,
    os_version: str | None = None,
) -> bool:
    """Evaluate Minecraft allow/disallow rules (default disallowed when rules exist)."""
    if not rules:
        return True
    if features is None:
        features = DEFAULT_FEATURES
    if os_version is None:
        os_version = platform.version() or ""

    allowed = False
    for rule in rules:
        if not isinstance(rule, dict):
            continue
        if not _rule_matches(rule, features, os_name, os_arch, os_version):
            continue
        action = rule.get("action")
        if action == "allow":
            allowed = True
        elif action == "disallow":
            allowed = False
    return allowed


def parse_maven_coordinate(name: str) -> tuple[str, str, str, str | None, str]:
    """Parse group:artifact:version[:classifier][@ext]."""
    if not isinstance(name, str) or not name.strip():
        raise SmokeError(f"Invalid library coordinate: {name!r}")
    coord, _, ext = name.partition("@")
    parts = coord.split(":")
    if len(parts) < 3 or not parts[0] or not parts[1] or not parts[2]:
        raise SmokeError(f"Invalid Maven coordinate: {name!r}")
    group, artifact, version = parts[0], parts[1], parts[2]
    classifier = parts[3] if len(parts) > 3 and parts[3] else None
    return group, artifact, version, classifier, ext or "jar"


def library_dedupe_key(name: str) -> str:
    group, artifact, _version, classifier, _ext = parse_maven_coordinate(name)
    return f"{group}:{artifact}" + (f":{classifier}" if classifier else "")


def resolve_library_path(lib: Mapping[str, Any], mc_root: str) -> str:
    downloads = lib.get("downloads")
    artifact_info = downloads.get("artifact") if isinstance(downloads, dict) else None
    rel_path = artifact_info.get("path") if isinstance(artifact_info, dict) else None
    if not rel_path:
        group, artifact, version, classifier, ext = parse_maven_coordinate(lib.get("name", ""))
        file_name = (
            f"{artifact}-{version}"
            + (f"-{classifier}" if classifier else "")
            + f".{ext}"
        )
        rel_path = "/".join((group.replace(".", "/"), artifact, version, file_name))
    rel_native = str(rel_path).replace("/", os.sep).replace("\\", os.sep)
    return os.path.join(mc_root, "libraries", rel_native)


def build_classpath(
    child: Mapping[str, Any],
    base: Mapping[str, Any],
    mc_root: str,
    base_id: str,
    features: Mapping[str, bool],
) -> tuple[list[str], list[str]]:
    """Merge base + child libraries, dedupe by group:artifact[:classifier], append vanilla jar."""
    libraries_dir = os.path.join(mc_root, "libraries")
    if not os.path.isdir(libraries_dir):
        raise SmokeError(f"Libraries directory not found: {libraries_dir}")

    resolved: dict[str, str] = {}
    order: list[str] = []
    overrides: list[str] = []

    for stage, version_data in (("base", base), ("child", child)):
        libraries = version_data.get("libraries") or []
        if not isinstance(libraries, list):
            raise SmokeError(f"'{stage}' version JSON has a non-list 'libraries' field")
        for lib in libraries:
            if not isinstance(lib, dict):
                continue
            if not evaluate_rules(lib.get("rules"), features):
                continue
            name = lib.get("name")
            key = library_dedupe_key(name)
            jar_path = resolve_library_path(lib, mc_root)
            if key in resolved:
                overrides.append(f"{key} (overridden by {stage})")
            else:
                order.append(key)
            resolved[key] = jar_path

    jars = [resolved[key] for key in order]
    vanilla_jar = os.path.join(mc_root, "versions", base_id, f"{base_id}.jar")
    missing = [path for path in jars if not os.path.isfile(path)]
    if not os.path.isfile(vanilla_jar):
        missing.append(vanilla_jar)
    if missing:
        raise SmokeError(
            "Missing classpath jar(s) ({}):\n  {}".format(len(missing), "\n  ".join(missing))
        )
    if not jars:
        raise SmokeError(
            f"No Minecraft library jars matched the {TARGET_OS_NAME} {TARGET_OS_ARCH} rules"
        )
    jars.append(vanilla_jar)
    return jars, overrides


def collect_arguments(
    entries: Sequence[Any] | None, features: Mapping[str, bool]
) -> list[str]:
    """Flatten string and conditional (rules/value) argument entries."""
    result: list[str] = []
    if not entries:
        return result
    for entry in entries:
        if isinstance(entry, str):
            result.append(entry)
        elif isinstance(entry, dict):
            rules = entry.get("rules")
            if evaluate_rules(rules, features):
                value = entry.get("value")
                if isinstance(value, str):
                    result.append(value)
                elif isinstance(value, (list, tuple)):
                    for item in value:
                        if isinstance(item, str):
                            result.append(item)
                        else:
                            raise SmokeError(f"Unsupported conditional argument value: {item!r}")
                elif value is not None:
                    result.append(str(value))
        else:
            raise SmokeError(f"Unsupported argument entry: {entry!r}")
    return result


def resolve_arguments(
    raw_args: Sequence[str], mapping: Mapping[str, str], where: str
) -> list[str]:
    resolved: list[str] = []
    for raw in raw_args:
        def _replace(match: re.Match[str]) -> str:
            key = match.group(1)
            if key not in mapping:
                raise SmokeError(
                    f"Unresolved placeholder '${{{key}}}' in {where} argument: {raw!r}"
                )
            return mapping[key]

        value = PLACEHOLDER_RE.sub(_replace, raw)
        if "${" in value:
            raise SmokeError(f"Unresolved placeholder remains in {where} argument: {value!r}")
        resolved.append(value)
    return resolved


def load_version_json(path: str) -> dict[str, Any]:
    if not os.path.isfile(path):
        raise SmokeError(f"Version JSON not found: {path}")
    try:
        with open(path, "r", encoding="utf-8-sig") as handle:
            data = json.load(handle)
    except (OSError, json.JSONDecodeError) as exc:
        raise SmokeError(f"Failed to parse version JSON '{path}': {exc}") from exc
    if not isinstance(data, dict):
        raise SmokeError(f"Version JSON '{path}' is not a JSON object")
    return data


@dataclass
class LaunchPlan:
    cmd: list[str]
    jvm_args: list[str]
    game_args: list[str]
    main_class: str
    classpath_jars: list[str]
    module_path_jars: list[str]
    overridden_keys: list[str]
    child_json: str
    base_json: str
    base_id: str
    version_name: str
    natives_dir: str
    natives_source: str
    assets_root: str
    asset_index_name: str
    asset_index_path: str
    log4j_config: str | None
    max_memory: int
    java: str
    smoke_dir: str
    instance: str
    source_kubejs: str
    mapping: dict[str, str] = field(default_factory=dict)


def build_launch_plan(
    *,
    instance: str,
    mc_root: str,
    smoke_dir: str,
    java: str,
    source_kubejs: str,
    version_json: str,
    natives_source: str,
    max_memory: int,
    dry_run: bool,
) -> LaunchPlan:
    if not os.path.isdir(source_kubejs):
        raise SmokeError(f"Source kubejs directory not found: {source_kubejs}")
    if not os.path.isdir(instance):
        raise SmokeError(f"Instance directory not found: {instance}")
    if not os.path.isfile(java):
        raise SmokeError(f"Java executable not found: {java}")

    child_json_path = version_json
    child = load_version_json(child_json_path)
    inherits_from = child.get("inheritsFrom")
    if not isinstance(inherits_from, str) or not inherits_from:
        raise SmokeError(f"{child_json_path} does not declare a string 'inheritsFrom'")

    base_json_path = os.path.join(mc_root, "versions", inherits_from, f"{inherits_from}.json")
    base = load_version_json(base_json_path)

    base_id = str(base.get("id") or inherits_from)
    version_name = str(child.get("id") or Path(instance).name)
    main_class = child.get("mainClass") or base.get("mainClass")
    if not isinstance(main_class, str) or not main_class.strip():
        raise SmokeError(f"No mainClass declared in {child_json_path} or {base_json_path}")

    assets_root = os.path.join(mc_root, "assets")
    if not os.path.isdir(assets_root):
        raise SmokeError(f"Assets directory not found: {assets_root}")
    asset_index_obj = base.get("assetIndex")
    asset_index_name = (
        str(asset_index_obj.get("id"))
        if isinstance(asset_index_obj, dict) and asset_index_obj.get("id")
        else None
    )
    if not asset_index_name:
        raise SmokeError(f"Base version JSON '{base_json_path}' does not declare assetIndex.id")
    asset_index_path = os.path.join(assets_root, "indexes", f"{asset_index_name}.json")
    if not os.path.isfile(asset_index_path):
        raise SmokeError(f"Asset index not found: {asset_index_path}")

    classpath_jars, overridden_keys = build_classpath(
        child, base, mc_root, base_id, DEFAULT_FEATURES
    )

    base_args = base.get("arguments") if isinstance(base.get("arguments"), dict) else {}
    child_args = child.get("arguments") if isinstance(child.get("arguments"), dict) else {}
    merged_jvm_raw = collect_arguments(base_args.get("jvm"), DEFAULT_FEATURES) + collect_arguments(
        child_args.get("jvm"), DEFAULT_FEATURES
    )
    merged_game_raw = collect_arguments(
        base_args.get("game"), DEFAULT_FEATURES
    ) + collect_arguments(child_args.get("game"), DEFAULT_FEATURES)

    natives_dir = os.path.join(smoke_dir, os.path.basename(natives_source))
    if not os.path.isdir(natives_dir):
        if dry_run and os.path.isdir(natives_source):
            pass  # will be mirrored into --smoke-dir during preparation
        else:
            raise SmokeError(
                f"Natives directory not found: {natives_dir}"
                + (
                    f" (source {natives_source} also missing)"
                    if not os.path.isdir(natives_source)
                    else ""
                )
            )

    smoke_log4j = os.path.join(smoke_dir, "log4j2.xml")
    instance_log4j = os.path.join(instance, "log4j2.xml")
    if os.path.isfile(smoke_log4j):
        log4j_config: str | None = smoke_log4j
    elif dry_run and os.path.isfile(instance_log4j):
        log4j_config = smoke_log4j  # will be copied during preparation
    else:
        log4j_config = None
    if log4j_config is not None and not os.path.isfile(log4j_config):
        if not (dry_run and os.path.isfile(instance_log4j)):
            raise SmokeError(f"log4j2.xml not found: {log4j_config}")

    version_type = str(child.get("type") or base.get("type") or "release")
    mapping: dict[str, str] = {
        "natives_directory": natives_dir,
        "library_directory": os.path.join(mc_root, "libraries"),
        "classpath_separator": os.pathsep,
        "classpath": os.pathsep.join(classpath_jars),
        "version_name": version_name,
        "launcher_name": "CDPRSmoke",
        "launcher_version": "1.0",
        "auth_player_name": "CDPRBot",
        "auth_uuid": "0" * 32,
        "auth_access_token": "0",
        "clientid": "0",
        "auth_xuid": "0",
        "user_type": "legacy",
        "version_type": version_type,
        "game_directory": smoke_dir,
        "assets_root": assets_root,
        "assets_index_name": asset_index_name,
        "resolution_width": str(WIDTH),
        "resolution_height": str(HEIGHT),
    }

    # Strip any manifest-provided memory / log4j flags so ours are authoritative.
    filtered_jvm_raw = [
        arg
        for arg in merged_jvm_raw
        if not arg.startswith("-Xmx") and not arg.startswith("-Dlog4j.configurationFile=")
    ]
    resolved_jvm = resolve_arguments(filtered_jvm_raw, mapping, "JVM")
    resolved_game = resolve_arguments(merged_game_raw, mapping, "game")

    # The inherited version JSON's ignoreList only excludes ${version_name}.jar
    # (the child jar), but inherited launches put the base version jar (e.g.
    # 1.21.1.jar) on the classpath. Exclude it too; otherwise BootstrapLauncher
    # treats it as an automatic module and collides with NeoForge's minecraft module.
    base_jar_name = f"{base_id}.jar"
    for index, value in enumerate(resolved_jvm):
        if value.startswith("-DignoreList="):
            ignored = [entry for entry in value[len("-DignoreList="):].split(",") if entry]
            if base_jar_name not in ignored:
                ignored.append(base_jar_name)
                resolved_jvm[index] = "-DignoreList=" + ",".join(ignored)

    if "--width" not in resolved_game:
        resolved_game.extend(["--width", str(WIDTH)])
    if "--height" not in resolved_game:
        resolved_game.extend(["--height", str(HEIGHT)])

    classpath_flags = [
        i for i, value in enumerate(resolved_jvm) if value in ("-cp", "-classpath", "--class-path")
    ]
    if not classpath_flags:
        raise SmokeError("Merged JVM arguments do not contain -cp/--class-path")

    module_path_jars: list[str] = []
    missing_module_jars: list[str] = []
    index = 0
    while index < len(resolved_jvm):
        flag = resolved_jvm[index]
        if flag in ("-p", "--module-path"):
            if index + 1 >= len(resolved_jvm):
                raise SmokeError(f"Module path flag '{flag}' has no value in JVM arguments")
            for entry in resolved_jvm[index + 1].split(os.pathsep):
                if not entry:
                    continue
                module_path_jars.append(entry)
                if not os.path.isfile(entry):
                    missing_module_jars.append(entry)
            index += 2
            continue
        index += 1
    if missing_module_jars:
        raise SmokeError(
            "Missing module-path jar(s) ({}):\n  {}".format(
                len(missing_module_jars), "\n  ".join(missing_module_jars)
            )
        )

    launch_jvm: list[str] = [f"-Xmx{max_memory}M"]
    if log4j_config is not None:
        launch_jvm.append(f"-Dlog4j.configurationFile={log4j_config}")
    launch_jvm.extend(resolved_jvm)

    cmd = [java] + launch_jvm + [main_class] + resolved_game
    unresolved = [arg for arg in cmd if "${" in arg]
    if unresolved:
        raise SmokeError(
            "Unresolved placeholder(s) remain in launch command:\n  " + "\n  ".join(unresolved)
        )

    return LaunchPlan(
        cmd=cmd,
        jvm_args=launch_jvm,
        game_args=resolved_game,
        main_class=main_class,
        classpath_jars=classpath_jars,
        module_path_jars=module_path_jars,
        overridden_keys=overridden_keys,
        child_json=child_json_path,
        base_json=base_json_path,
        base_id=base_id,
        version_name=version_name,
        natives_dir=natives_dir,
        natives_source=natives_source,
        assets_root=assets_root,
        asset_index_name=asset_index_name,
        asset_index_path=asset_index_path,
        log4j_config=log4j_config,
        max_memory=max_memory,
        java=java,
        smoke_dir=smoke_dir,
        instance=instance,
        source_kubejs=source_kubejs,
        mapping=mapping,
    )


def _flag_value(argv: Sequence[str], flag: str) -> str | None:
    try:
        index = argv.index(flag)
    except ValueError:
        return None
    return argv[index + 1] if index + 1 < len(argv) else None


def print_dry_run_report(plan: LaunchPlan) -> None:
    print("=== CDPR CLIENT KUBEJS SMOKE TEST - DRY RUN ===")
    print(f"Source kubejs : {plan.source_kubejs} [exists]")
    print(f"Instance      : {plan.instance} [exists]")
    print(f"Version JSON  : {plan.child_json}")
    print(f"Base JSON     : {plan.base_json} (inheritsFrom={plan.base_id})")
    print(f"Main class    : {plan.main_class}")
    print(f"Java          : {plan.java} [exists, Java 21]")
    print(f"Smoke dir     : {plan.smoke_dir} (NOT created/modified in --dry-run)")
    print(
        f"Classpath     : {len(plan.classpath_jars)} jars verified on disk "
        f"({len(plan.classpath_jars) - 1} libraries + {plan.base_id}.jar; "
        f"{len(plan.overridden_keys)} child library override(s))"
    )
    print(f"Module path   : {len(plan.module_path_jars)} jars verified on disk")
    print(
        f"Assets        : {plan.assets_root} [exists]; index {plan.asset_index_name} "
        f"-> {plan.asset_index_path} [exists]"
    )
    if os.path.isdir(plan.natives_dir):
        print(f"Natives       : {plan.natives_dir} [exists]")
    else:
        print(
            f"Natives       : {plan.natives_dir} [will be copied from "
            f"{plan.natives_source} (exists)]"
        )
    print(f"Memory        : -Xmx{plan.max_memory}M")
    width = _flag_value(plan.game_args, "--width")
    height = _flag_value(plan.game_args, "--height")
    print(f"Resolution    : --width {width} --height {height}")
    if plan.log4j_config:
        print(
            "log4j2.xml    : "
            f"{plan.log4j_config} -> -Dlog4j.configurationFile={plan.log4j_config}"
        )
    else:
        print("log4j2.xml    : not present; -Dlog4j.configurationFile not added")

    classpath_string = os.pathsep.join(plan.classpath_jars)
    print(f"Resolved JVM args ({len(plan.jvm_args)}):")
    for arg in plan.jvm_args:
        if arg == classpath_string:
            print(f"  <classpath: {len(plan.classpath_jars)} jars>")
        else:
            print(f"  {arg}")
    print(f"Resolved game args ({len(plan.game_args)}):")
    for arg in plan.game_args:
        print(f"  {arg}")
    print(
        f"Unresolved ${{...}} placeholders: 0 (validated {len(plan.cmd)} launch arguments)"
    )
    print(
        "DRY RUN OK: all command-line inputs validated; --smoke-dir untouched; Java not launched."
    )


# ---------------------------------------------------------------------------
# Smoke directory preparation
# ---------------------------------------------------------------------------

def validate_smoke_isolation(
    smoke_dir: str, instance: str, source: str, source_kubejs: str, mc_root: str
) -> None:
    smoke_key = real_key(smoke_dir)
    instance_key = real_key(instance)
    source_key = real_key(source)
    source_kubejs_key = real_key(source_kubejs)
    mc_root_key = real_key(mc_root)

    if path_is_within(smoke_dir, instance) or path_is_within(instance, smoke_dir):
        raise SmokeError(
            "--smoke-dir must not overlap --instance (same/parent/child directory): "
            f"smoke={smoke_dir!r} instance={instance!r}"
        )
    if smoke_key == instance_key:
        raise SmokeError("--smoke-dir must differ from --instance")
    if path_is_within(smoke_dir, source) or path_is_within(source, smoke_dir):
        raise SmokeError(
            "--smoke-dir must not overlap --source (same/parent/child directory): "
            f"smoke={smoke_dir!r} source={source!r}"
        )
    if path_is_within(smoke_dir, source_kubejs) or path_is_within(source_kubejs, smoke_dir):
        raise SmokeError(
            "--smoke-dir must not overlap <source>/kubejs (same/parent/child directory): "
            f"smoke={smoke_dir!r} source_kubejs={source_kubejs!r}"
        )
    if smoke_key == mc_root_key:
        raise SmokeError(f"--smoke-dir must not be --mc-root: {smoke_dir!r}")


def validate_smoke_dir_ownership(smoke_dir: str) -> None:
    """Refuse to wipe a non-empty --smoke-dir that lacks the ownership sentinel."""
    if not os.path.lexists(smoke_dir):
        return
    if not os.path.isdir(smoke_dir):
        raise SmokeError(
            f"--smoke-dir exists but is not a directory: {smoke_dir!r}. "
            "Point --smoke-dir at a dedicated directory."
        )
    with os.scandir(smoke_dir) as entries:
        names = [entry.name for entry in entries]
    if not names:
        return
    if SMOKE_SENTINEL in names:
        return
    raise SmokeError(
        f"Refusing to wipe unmarked --smoke-dir '{smoke_dir}': directory is non-empty and "
        f"does not contain '{SMOKE_SENTINEL}'. Point --smoke-dir at an empty/dedicated "
        f"directory, or create '{SMOKE_SENTINEL}' inside it if you intentionally want to "
        "reuse an existing smoke directory."
    )


def prepare_smoke_dir(
    *,
    smoke_dir: str,
    instance: str,
    source_kubejs: str,
    natives_source: str,
) -> list[str]:
    results: list[str] = []
    validate_smoke_dir_ownership(smoke_dir)
    os.makedirs(smoke_dir, exist_ok=True)
    sentinel_path = os.path.join(smoke_dir, SMOKE_SENTINEL)
    with open(sentinel_path, "w", encoding="utf-8") as handle:
        handle.write("CDPR isolated client KubeJS smoke directory; safe to wipe.\n")
    results.append(f"smoke marker: {sentinel_path}")

    # 1. mods junction/symlink -> real instance mods (never copy/rename link target).
    mods_src = os.path.join(instance, "mods")
    mods_dst = os.path.join(smoke_dir, "mods")
    if not os.path.isdir(mods_src):
        raise SmokeError(f"Instance mods directory not found: {mods_src}")
    junction_status = ensure_junction(mods_dst, mods_src)
    results.append(f"mods link: {mods_dst} -> {mods_src} ({junction_status})")

    # 2. mirror the KubeJS tree from --source cleanly.
    kubejs_dst = os.path.join(smoke_dir, "kubejs")
    mode = mirror_directory(source_kubejs, kubejs_dst)
    results.append(f"kubejs mirror: {source_kubejs} -> {kubejs_dst} ({mode})")

    # 3. copy instance directories if present, removing stale smoke copies otherwise.
    for name in COPY_DIR_NAMES:
        src = os.path.join(instance, name)
        dst = os.path.join(smoke_dir, name)
        if os.path.isdir(src):
            mode = mirror_directory(src, dst)
            results.append(f"{name}/: mirrored from instance ({mode})")
        else:
            if os.path.lexists(dst):
                remove_path(dst)
                results.append(f"{name}/: absent in instance; removed stale smoke copy")
            else:
                results.append(f"{name}/: absent in instance; skipped")

    # 3b. copy natives directly from the resolved --natives-dir/source path.
    natives_name = os.path.basename(natives_source)
    natives_dst = os.path.join(smoke_dir, natives_name)
    if os.path.isdir(natives_source):
        mode = mirror_directory(natives_source, natives_dst)
        results.append(f"{natives_name}/: mirrored from natives source ({mode})")
    else:
        if os.path.lexists(natives_dst):
            remove_path(natives_dst)
            results.append(f"{natives_name}/: absent at natives source; removed stale smoke copy")
        else:
            results.append(f"{natives_name}/: absent at natives source; skipped")

    # 4. copy log4j2.xml if present in instance.
    instance_log4j = os.path.join(instance, "log4j2.xml")
    smoke_log4j = os.path.join(smoke_dir, "log4j2.xml")
    if os.path.isfile(instance_log4j):
        copy_file(instance_log4j, smoke_log4j)
        results.append(f"log4j2.xml: copied from {instance_log4j}")
    else:
        results.append("log4j2.xml: absent in instance; skipped")

    # 5. clear logs / crash-reports and create empty saves (never inherit instance state).
    for name in ("logs", "crash-reports", "saves"):
        dst = os.path.join(smoke_dir, name)
        if os.path.lexists(dst):
            remove_path(dst)
        os.makedirs(dst, exist_ok=True)
    results.append("cleared logs/ and crash-reports/; recreated empty saves/")

    # 6. never inherit options.txt from the instance (and break any stale link to it).
    options_dst = os.path.join(smoke_dir, "options.txt")
    if os.path.lexists(options_dst):
        remove_path(options_dst)
        results.append("removed stale smoke-dir options.txt (never copied from instance)")
    return results


# ---------------------------------------------------------------------------
# Log parsing + launch monitoring
# ---------------------------------------------------------------------------

@dataclass
class KjsSummary:
    loaded: int
    total: int
    errors: int
    warnings: int
    matched_text: str


def read_text_file(path: str) -> str | None:
    try:
        with open(path, "r", encoding="utf-8", errors="replace") as handle:
            return handle.read()
    except OSError:
        return None


def parse_kjs_summary(text: str | None, pattern: re.Pattern[str]) -> KjsSummary | None:
    if not text:
        return None
    matches = list(pattern.finditer(text))
    if not matches:
        return None
    match = matches[-1]
    return KjsSummary(
        loaded=int(match.group(1)),
        total=int(match.group(2)),
        errors=int(match.group(3)),
        warnings=int(match.group(4)),
        matched_text=match.group(0),
    )


def collect_error_warn_lines(
    text: str | None,
) -> tuple[list[str], list[str], list[str]]:
    error_lines: list[str] = []
    warn_lines: list[str] = []
    fatal_lines: list[str] = []
    if text:
        for line in text.splitlines():
            if "[ERROR]" in line:
                error_lines.append(line)
            if "[WARN]" in line:
                warn_lines.append(line)
            if "[FATAL]" in line:
                fatal_lines.append(line)
    return error_lines, warn_lines, fatal_lines


def is_latest_log_error_line(line: str) -> bool:
    if not SCOPE_RE.search(line):
        return False
    if ERROR_LEVEL_RE.search(line):
        return True
    if re.search(r"mixin", line, re.IGNORECASE) and re.search(
        r"error|exception|failed|failure", line, re.IGNORECASE
    ):
        return True
    return False


def list_files_recursive(root: str) -> list[str]:
    files: list[str] = []
    if not os.path.isdir(root):
        return files
    for dirpath, _dirnames, filenames in os.walk(root):
        for filename in filenames:
            files.append(os.path.join(dirpath, filename))
    files.sort()
    return files


def poll_kubejs_markers(
    startup_path: str, client_path: str
) -> tuple[KjsSummary | None, KjsSummary | None, bool]:
    startup_text = read_text_file(startup_path)
    client_text = read_text_file(client_path)
    startup = parse_kjs_summary(startup_text, STARTUP_SUMMARY_RE)
    client = parse_kjs_summary(client_text, CLIENT_SUMMARY_RE)
    reload_complete = bool(client_text is not None and RELOAD_MARKER in client_text)
    return startup, client, reload_complete


def terminate_process_tree(proc: subprocess.Popen[Any]) -> str:
    """Forcefully terminate the whole JVM process tree (taskkill on Windows, killpg on POSIX)."""
    notes: list[str] = []
    current_rc = proc.poll()
    if current_rc is not None:
        notes.append(f"process had already exited (rc={current_rc})")
        return "; ".join(notes)

    pid = proc.pid
    if os.name == "nt":
        taskkill = shutil.which("taskkill")
        if taskkill is None:
            system_root = os.environ.get("SystemRoot")
            if system_root:
                candidate = os.path.join(system_root, "System32", "taskkill.exe")
                if os.path.isfile(candidate):
                    taskkill = candidate
        if taskkill is None:
            notes.append("taskkill not found; falling back to proc.kill()")
        else:
            try:
                result = subprocess.run(
                    [taskkill, "/PID", str(pid), "/T", "/F"],
                    stdout=subprocess.PIPE,
                    stderr=subprocess.STDOUT,
                    check=False,
                )
                output = (
                    result.stdout.decode("utf-8", errors="replace").strip()
                    if result.stdout
                    else ""
                )
                notes.append(
                    f"taskkill /PID {pid} /T /F -> rc={result.returncode}"
                    + (f" [{output}]" if output else "")
                )
            except OSError as exc:
                notes.append(f"taskkill failed to start: {exc}")
    else:
        pgid: int | None = None
        try:
            pgid = os.getpgid(pid)
            os.killpg(pgid, signal.SIGTERM)
            notes.append(f"killpg(SIGTERM) -> pgid={pgid}")
        except (ProcessLookupError, PermissionError, OSError) as exc:
            notes.append(f"killpg(SIGTERM) failed: {exc}")

        try:
            proc.wait(timeout=10)
            notes.append(f"process exited rc={proc.returncode}")
            return "; ".join(notes)
        except subprocess.TimeoutExpired:
            notes.append("process still alive after 10s; sending SIGKILL")
        try:
            if pgid is not None:
                os.killpg(pgid, signal.SIGKILL)
            else:
                proc.kill()
        except (ProcessLookupError, PermissionError, OSError) as exc:
            notes.append(f"killpg(SIGKILL) failed: {exc}")
            try:
                proc.kill()
            except OSError:
                pass

    try:
        proc.wait(timeout=20)
        notes.append(f"process exited rc={proc.returncode}")
    except subprocess.TimeoutExpired:
        notes.append("process still alive after wait timeout; calling proc.kill()")
        try:
            proc.kill()
            proc.wait(timeout=10)
            notes.append(f"process exited rc={proc.returncode} after proc.kill()")
        except Exception as exc:  # noqa: BLE001 - cleanup must not raise
            notes.append(f"failed to kill process: {exc}")
    return "; ".join(notes)


def run_and_verify(
    plan: LaunchPlan, timeout: int, source_kubejs: str
) -> int:
    smoke_dir = plan.smoke_dir
    logs_dir = os.path.join(smoke_dir, "logs")
    os.makedirs(logs_dir, exist_ok=True)

    stdout_log = os.path.join(logs_dir, "smoke-stdout.log")
    startup_path = os.path.join(logs_dir, "kubejs", "startup.log")
    client_path = os.path.join(logs_dir, "kubejs", "client.log")
    latest_log_path = os.path.join(logs_dir, "latest.log")
    crash_dir = os.path.join(smoke_dir, "crash-reports")

    log_handle: Any = None
    proc: subprocess.Popen[Any] | None = None
    condition: str | None = None
    termination_note = ""
    start_time = time.monotonic()

    print(f"Launching client (cwd={smoke_dir}, timeout={timeout}s, -Xmx{plan.max_memory}M)...")
    try:
        try:
            log_handle = open(stdout_log, "wb")
            popen_kwargs: dict[str, Any] = {}
            if os.name != "nt":
                popen_kwargs["start_new_session"] = True
            proc = subprocess.Popen(
                plan.cmd,
                cwd=smoke_dir,
                stdout=log_handle,
                stderr=subprocess.STDOUT,
                shell=False,
                **popen_kwargs,
            )
        except OSError as exc:
            raise SmokeError(f"Failed to launch Java client (cwd={smoke_dir}): {exc}") from exc

        print(
            f"Started Java pid={proc.pid}; polling KubeJS logs every 2s for startup + client "
            "summaries and 'Client resource reload complete!'..."
        )
        while True:
            elapsed = time.monotonic() - start_time
            startup, client, reload_complete = poll_kubejs_markers(startup_path, client_path)
            if startup is not None and client is not None and reload_complete:
                condition = "COMPLETED"
                break

            crash_files = list_files_recursive(crash_dir)
            if crash_files:
                condition = "CRASH_REPORT"
                break

            exit_code = proc.poll()
            if exit_code is not None:
                # Re-read once after exit so logs flushed during shutdown are not lost.
                startup, client, reload_complete = poll_kubejs_markers(startup_path, client_path)
                if startup is not None and client is not None and reload_complete:
                    condition = "COMPLETED"
                else:
                    condition = "EARLY_EXIT"
                break

            if elapsed >= timeout:
                condition = "TIMEOUT"
                break

            remaining = max(0.0, timeout - elapsed)
            time.sleep(min(2.0, remaining) if remaining > 0 else 2.0)

        if condition == "COMPLETED":
            # Wait briefly so buffered log writes are flushed before terminating.
            time.sleep(2.0)
    finally:
        if proc is not None:
            if proc.poll() is None:
                termination_note = terminate_process_tree(proc)
            else:
                termination_note = f"process exited on its own (rc={proc.returncode})"
        if log_handle is not None:
            try:
                log_handle.close()
            except OSError:
                pass

    elapsed = time.monotonic() - start_time
    java_rc = proc.returncode if proc is not None else None
    java_pid = proc.pid if proc is not None else None
    return summarize_and_report(
        plan=plan,
        timeout=timeout,
        condition=condition or "UNKNOWN",
        elapsed=elapsed,
        java_pid=java_pid,
        java_rc=java_rc,
        termination_note=termination_note,
        source_kubejs=source_kubejs,
        startup_path=startup_path,
        client_path=client_path,
        latest_log_path=latest_log_path,
        crash_dir=crash_dir,
    )


def summarize_and_report(
    *,
    plan: LaunchPlan,
    timeout: int,
    condition: str,
    elapsed: float,
    java_pid: int | None,
    java_rc: int | None,
    termination_note: str,
    source_kubejs: str,
    startup_path: str,
    client_path: str,
    latest_log_path: str,
    crash_dir: str,
) -> int:
    startup_text = read_text_file(startup_path)
    client_text = read_text_file(client_path)
    latest_text = read_text_file(latest_log_path)

    startup = parse_kjs_summary(startup_text, STARTUP_SUMMARY_RE)
    client = parse_kjs_summary(client_text, CLIENT_SUMMARY_RE)
    reload_complete = bool(client_text is not None and RELOAD_MARKER in client_text)

    startup_errors, startup_warnings, startup_fatals = collect_error_warn_lines(startup_text)
    client_errors, client_warnings, client_fatals = collect_error_warn_lines(client_text)
    latest_errors = [
        line for line in (latest_text or "").splitlines() if is_latest_log_error_line(line)
    ]
    crash_reports = list_files_recursive(crash_dir)

    print("")
    print("=" * 78)
    print("CLIENT KUBEJS SMOKE TEST REPORT")
    print("=" * 78)
    print(f"Elapsed time     : {elapsed:.1f} s (timeout {timeout} s)")
    print(f"Exit condition   : {condition}")
    print(f"Smoke directory  : {plan.smoke_dir}")
    print(f"Source kubejs    : {source_kubejs}")
    print(f"Java process     : pid={java_pid}, returncode={java_rc}")
    print(f"Termination      : {termination_note}")
    print("")

    if startup is not None:
        print(
            f"Startup scripts  : {startup.loaded}/{startup.total} loaded, "
            f"{startup.errors} errors, {startup.warnings} warnings"
        )
        print(f"  summary        : {startup.matched_text}")
    else:
        print("Startup scripts  : summary NOT FOUND")
    print(f"  [ERROR] lines  : {len(startup_errors)}")
    for line in startup_errors:
        print(f"    {line}")
    print(f"  [WARN] lines   : {len(startup_warnings)}")
    for line in startup_warnings:
        print(f"    {line}")
    if startup_fatals:
        print(f"  [FATAL] lines  : {len(startup_fatals)}")
        for line in startup_fatals:
            print(f"    {line}")
    print("")

    if client is not None:
        print(
            f"Client scripts   : {client.loaded}/{client.total} loaded, "
            f"{client.errors} errors, {client.warnings} warnings"
        )
        print(f"  summary        : {client.matched_text}")
    else:
        print("Client scripts   : summary NOT FOUND")
    print(f"  Client resource reload complete!: {reload_complete}")
    print(f"  [ERROR] lines  : {len(client_errors)}")
    for line in client_errors:
        print(f"    {line}")
    print(f"  [WARN] lines   : {len(client_warnings)}")
    for line in client_warnings:
        print(f"    {line}")
    if client_fatals:
        print(f"  [FATAL] lines  : {len(client_fatals)}")
        for line in client_fatals:
            print(f"    {line}")
    print("")

    print(
        "latest.log error/Mixin lines matching kubejs|ponder|rhino|createdelightcore "
        f"(visibility): {len(latest_errors)}"
    )
    for line in latest_errors:
        print(f"  ! {line}")
    print("")

    print(f"Crash reports    : {len(crash_reports)}")
    for path in crash_reports:
        print(f"  - {path}")
    print("")

    criteria: list[tuple[str, bool]] = [
        (
            "Both KubeJS startup and client summaries matched",
            startup is not None and client is not None,
        ),
        (
            "Startup scripts loaded == total and total > 0",
            startup is not None and startup.total > 0 and startup.loaded == startup.total,
        ),
        (
            "Client scripts loaded == total and total > 0",
            client is not None and client.total > 0 and client.loaded == client.total,
        ),
        (
            "Startup errors == 0 and client errors == 0",
            startup is not None
            and client is not None
            and startup.errors == 0
            and client.errors == 0,
        ),
        (
            "No [ERROR] lines in startup.log or client.log",
            len(startup_errors) == 0 and len(client_errors) == 0,
        ),
        ("Client resource reload complete!", reload_complete),
        ("Zero crash reports", len(crash_reports) == 0),
    ]
    print("Verification criteria:")
    for label, passed in criteria:
        print(f"  [{'PASS' if passed else 'FAIL'}] {label}")
    ok = all(passed for _label, passed in criteria)
    exit_code = 0 if ok else 1
    print("")
    print(f"RESULT: {'PASS' if ok else 'FAIL'} (exit code {exit_code})")
    return exit_code


# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------

def build_arg_parser() -> argparse.ArgumentParser:
    env_instance = os.environ.get("CDPR_CLIENT_INSTANCE_DIR")
    env_smoke = os.environ.get("CDPR_TEST_CLIENT_DIR")
    env_mc_root = os.environ.get("CDPR_MC_ROOT")
    default_source = detect_default_source()

    parser = argparse.ArgumentParser(
        description=(
            "Automated offline client KubeJS verification for the CDPR 1.21.1 "
            "NeoForge instance (Layer 1 static check + Layer 2 isolated offline "
            "client smoke run). Never modifies the real --instance saves, "
            "options.txt, or logs."
        )
    )
    parser.add_argument(
        "--source",
        default=str(default_source) if default_source else None,
        help=(
            "Path to the CDPR repo/worktree whose kubejs/ tree will be tested "
            "(defaults to auto-detected repo root)"
        ),
    )
    parser.add_argument(
        "--instance",
        default=env_instance,
        help=(
            "Real CDPR client instance directory (read-only source of configs/natives/mods). "
            "Defaults to CDPR_CLIENT_INSTANCE_DIR env var."
        ),
    )
    parser.add_argument(
        "--mc-root",
        default=env_mc_root,
        help=(
            "Minecraft root containing libraries/ and assets/ "
            "(defaults to CDPR_MC_ROOT env var, else inferred from --instance)"
        ),
    )
    parser.add_argument(
        "--smoke-dir",
        default=env_smoke,
        help=(
            "Isolated working directory used for the test "
            "(defaults to CDPR_TEST_CLIENT_DIR env var)"
        ),
    )
    parser.add_argument(
        "--java",
        default=None,
        help=(
            "Path to a Java 21 executable "
            "(defaults to CDPR_JAVA21_BIN, Java 21 JAVA_HOME, or PATH)"
        ),
    )
    parser.add_argument(
        "--version-json",
        default=None,
        help=(
            "Client version JSON override "
            "(defaults to <instance>/<instance>.json or a single *.json with mainClass)"
        ),
    )
    parser.add_argument(
        "--natives-dir",
        default=None,
        help=(
            "Natives directory override "
            "(defaults to a natives-* directory in --instance matching this OS/arch)"
        ),
    )
    parser.add_argument(
        "--max-memory",
        type=int,
        default=DEFAULT_MAX_MEMORY,
        help=f"JVM max heap in MB (-Xmx). Default: {DEFAULT_MAX_MEMORY}",
    )
    parser.add_argument(
        "--timeout",
        type=int,
        default=DEFAULT_TIMEOUT,
        help=f"Maximum wait for KubeJS markers in seconds. Default: {DEFAULT_TIMEOUT}",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help=(
            "Prepare and validate the command line (version JSONs, classpath, module path, "
            "natives, assets, resolved placeholders) without modifying --smoke-dir or "
            "launching Java."
        ),
    )
    parser.add_argument(
        "--static-only",
        action="store_true",
        help=(
            "Run only Layer 1 (global-write scan + node --check on client scripts) "
            "and exit without requiring --instance/--smoke-dir/Java."
        ),
    )
    parser.add_argument(
        "--skip-static",
        action="store_true",
        help="Skip the automatic Layer 1 static check before launching the client.",
    )
    return parser


def _reconfigure_stdio() -> None:
    for stream in (sys.stdout, sys.stderr):
        try:
            stream.reconfigure(encoding="utf-8", errors="replace")  # type: ignore[attr-defined]
        except (AttributeError, ValueError):
            pass


def resolve_mc_root(explicit: str | None, instance: str) -> str:
    if explicit:
        return normalize_path(explicit)
    instance_path = Path(instance)
    inferred = instance_path.parent.parent
    if (inferred / "libraries").is_dir() and (inferred / "assets").is_dir():
        return str(inferred)
    raise SmokeError(
        "Could not infer the Minecraft root from --instance "
        f"(expected libraries/ and assets/ in {inferred}); "
        "pass --mc-root or set CDPR_MC_ROOT in the environment."
    )


def main(argv: Sequence[str] | None = None) -> int:
    _reconfigure_stdio()
    parser = build_arg_parser()
    args = parser.parse_args(argv)
    if args.max_memory <= 0:
        parser.error("--max-memory must be a positive integer (MB)")
    if args.timeout <= 0:
        parser.error("--timeout must be a positive integer (seconds)")

    try:
        if args.source is None:
            raise SmokeError("--source is required when not running inside a CDPR checkout.")
        source = normalize_path(args.source)
        source_kubejs = os.path.join(source, "kubejs")
        if not os.path.isdir(source_kubejs):
            raise SmokeError(f"Source kubejs directory not found: {source_kubejs}")

        if args.static_only:
            violations, node_failures = run_static_checks(Path(source))
            return 0 if (violations == 0 and node_failures == 0) else 1

        instance_raw = args.instance
        smoke_raw = args.smoke_dir
        if not instance_raw:
            raise SmokeError(
                "pass --instance or set CDPR_CLIENT_INSTANCE_DIR in the environment."
            )
        if not smoke_raw:
            raise SmokeError(
                "pass --smoke-dir or set CDPR_TEST_CLIENT_DIR in the environment."
            )

        instance = normalize_path(instance_raw)
        smoke_dir = normalize_path(smoke_raw)
        if not os.path.isdir(instance):
            raise SmokeError(f"Instance directory not found: {instance}")
        mc_root = resolve_mc_root(args.mc_root, instance)

        java_raw = args.java or default_java_executable()
        if not java_raw:
            raise SmokeError(
                "Java 21 executable not found; set CDPR_JAVA21_BIN or pass --java "
                "pointing to a JDK 21 java executable."
            )
        java = resolve_java_executable(java_raw)
        ensure_java21(java)

        version_json = (
            normalize_path(args.version_json)
            if args.version_json
            else find_version_json(instance)
        )
        natives_source = (
            normalize_path(args.natives_dir)
            if args.natives_dir
            else find_natives_dir(instance)
        )
        if not os.path.isdir(natives_source):
            raise SmokeError(f"Natives directory not found: {natives_source}")

        validate_smoke_isolation(smoke_dir, instance, source, source_kubejs, mc_root)

        plan_args = dict(
            instance=instance,
            mc_root=mc_root,
            smoke_dir=smoke_dir,
            java=java,
            source_kubejs=source_kubejs,
            version_json=version_json,
            natives_source=natives_source,
            max_memory=args.max_memory,
        )

        if args.dry_run:
            plan = build_launch_plan(dry_run=True, **plan_args)
            print_dry_run_report(plan)
            return 0

        if args.skip_static:
            print("Layer 1 static KubeJS check skipped (--skip-static).")
        else:
            violations, node_failures = run_static_checks(Path(source))
            if violations or node_failures:
                raise SmokeError(
                    "Layer 1 static KubeJS check failed "
                    f"({violations} global-write violation(s), {node_failures} node --check "
                    "failure(s)); fix the scripts or pass --skip-static."
                )
            print("")

        # Preflight validation before copying anything into --smoke-dir.
        build_launch_plan(dry_run=True, **plan_args)

        print(f"Preparing isolated smoke directory: {smoke_dir}")
        prep_results = prepare_smoke_dir(
            smoke_dir=smoke_dir,
            instance=instance,
            source_kubejs=source_kubejs,
            natives_source=natives_source,
        )
        for line in prep_results:
            print(f"  - {line}")

        plan = build_launch_plan(dry_run=False, **plan_args)
        print(
            f"Command validated: classpath={len(plan.classpath_jars)} jars, "
            f"module-path={len(plan.module_path_jars)} jars, mainClass={plan.main_class}, "
            f"natives={plan.natives_dir}"
        )
        print(
            f"log4j config: {plan.log4j_config or '(none)'}; "
            f"resolution: --width {_flag_value(plan.game_args, '--width')} "
            f"--height {_flag_value(plan.game_args, '--height')}"
        )
        return run_and_verify(plan, args.timeout, source_kubejs)
    except SmokeError as exc:
        print(f"ERROR: {exc}", file=sys.stderr, flush=True)
        return 1
    except KeyboardInterrupt:
        print(
            "ERROR: interrupted by user; JVM process tree terminated in cleanup.",
            file=sys.stderr,
            flush=True,
        )
        return 1
    except Exception:  # noqa: BLE001
        traceback.print_exc()
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
