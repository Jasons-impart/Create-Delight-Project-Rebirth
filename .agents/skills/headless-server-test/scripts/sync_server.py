#!/usr/bin/env python3
"""Sync a Create Delight Project Rebirth (CDPR) checkout into an isolated
dedicated NeoForge server directory following packwiz-modpack side-filtering rules.
"""

from __future__ import annotations

import argparse
import os
import re
import shutil
import sys
from pathlib import Path

FILENAME_RE = re.compile(r'^\s*filename\s*=\s*"([^"]+)"\s*(?:#.*)?$', re.MULTILINE)


def detect_default_source() -> Path | None:
    """Locate the CDPR source root from CWD or script ancestors."""
    candidates = [Path.cwd(), *Path.cwd().parents, *Path(__file__).resolve().parents]
    seen: set[Path] = set()
    for base in candidates:
        resolved = base.resolve()
        if resolved in seen:
            continue
        seen.add(resolved)
        if (resolved / "mods" / "common").is_dir() and (resolved / "pack" / "pack.toml").is_file():
            return resolved
    return None


def parse_descriptor_filename(path: Path) -> str:
    text = path.read_text(encoding="utf-8")
    match = FILENAME_RE.search(text)
    if not match:
        raise ValueError(f"Missing filename field in descriptor: {path}")
    return match.group(1)


def copy_if_changed(src: Path, dst: Path) -> bool:
    dst.parent.mkdir(parents=True, exist_ok=True)
    if dst.exists():
        s_stat = src.stat()
        d_stat = dst.stat()
        if s_stat.st_size == d_stat.st_size and int(s_stat.st_mtime) == int(d_stat.st_mtime):
            return False
    shutil.copy2(src, dst)
    return True


def mirror_tree(src_dir: Path, dst_dir: Path, exclude_top_dirs: set[str] | None = None) -> tuple[int, int]:
    """Mirror src_dir into dst_dir, copying changed files and pruning stale ones."""
    exclude_top_dirs = exclude_top_dirs or set()
    copied = 0
    removed = 0
    expected_rel: set[Path] = set()

    for root, dirs, files in os.walk(src_dir):
        root_path = Path(root)
        rel_root = root_path.relative_to(src_dir)
        if rel_root == Path(".") and exclude_top_dirs:
            dirs[:] = [d for d in dirs if d not in exclude_top_dirs]
        else:
            dirs[:] = [d for d in dirs if d != ".probe"]

        for name in files:
            src_file = root_path / name
            rel_file = rel_root / name if rel_root != Path(".") else Path(name)
            expected_rel.add(rel_file)
            if copy_if_changed(src_file, dst_dir / rel_file):
                copied += 1

    if dst_dir.exists():
        for root, _dirs, files in os.walk(dst_dir, topdown=False):
            root_path = Path(root)
            rel_root = root_path.relative_to(dst_dir)
            top_part = rel_root.parts[0] if rel_root.parts else None
            if top_part in exclude_top_dirs:
                for name in files:
                    (root_path / name).unlink()
                    removed += 1
            else:
                for name in files:
                    rel_file = rel_root / name if rel_root != Path(".") else Path(name)
                    if rel_file not in expected_rel:
                        (root_path / name).unlink()
                        removed += 1
            if root_path != dst_dir and not any(root_path.iterdir()):
                root_path.rmdir()

    return copied, removed


def sync_mods(source: Path, mods_source: Path, server_mods: Path) -> tuple[int, int, str | None, list[str]]:
    server_mods.mkdir(parents=True, exist_ok=True)
    server_descriptors: list[Path] = []
    for folder in ("common", "server"):
        desc_dir = source / "mods" / folder
        if desc_dir.is_dir():
            server_descriptors.extend(sorted(desc_dir.glob("*.pw.toml")))

    client_dir = source / "mods" / "client"
    client_descriptors = sorted(client_dir.glob("*.pw.toml")) if client_dir.is_dir() else []
    client_jars = {parse_descriptor_filename(p) for p in client_descriptors}

    target_jars: dict[str, Path] = {}
    dev_core_used: str | None = None
    missing: list[str] = []

    for desc in server_descriptors:
        expected_name = parse_descriptor_filename(desc)
        candidate = mods_source / expected_name
        if candidate.is_file():
            target_jars[expected_name] = candidate
            continue

        if desc.name == "create-delight-core.pw.toml":
            core_candidates = sorted(mods_source.glob("createdelightcore-*.jar"))
            if len(core_candidates) == 1:
                dev_jar = core_candidates[0]
                target_jars[dev_jar.name] = dev_jar
                dev_core_used = f"{dev_jar.name} (replaces descriptor {expected_name})"
                continue

        missing.append(f"{desc.relative_to(source)} -> {expected_name}")

    if missing:
        raise FileNotFoundError(
            "Missing server mod JARs in mods source:\n  " + "\n  ".join(missing)
        )

    leaked = set(target_jars) & client_jars
    if leaked:
        raise RuntimeError(f"Client-only JARs unexpectedly in server set: {sorted(leaked)}")

    copied = 0
    for name, src_jar in target_jars.items():
        if copy_if_changed(src_jar, server_mods / name):
            copied += 1

    removed = 0
    for existing in list(server_mods.glob("*.jar")):
        if existing.name not in target_jars:
            existing.unlink()
            removed += 1

    present_client = [p.name for p in server_mods.glob("*.jar") if p.name in client_jars]
    if present_client:
        raise RuntimeError(f"Verification failed: client JARs present in {server_mods}: {present_client}")

    return len(target_jars), len(client_jars), dev_core_used, [f"copied={copied}, removed={removed}"]


def ensure_test_defaults(server_dir: Path, source: Path, reset_config: bool) -> None:
    for rel in ("variables.txt", "start.bat", "start.sh"):
        src = source / "pack" / rel
        dst = server_dir / rel
        if src.is_file() and (reset_config or not dst.exists()):
            shutil.copy2(src, dst)

    eula = server_dir / "eula.txt"
    if reset_config or not eula.exists():
        eula.write_text("eula=true\n", encoding="utf-8")

    jvm_args = server_dir / "user_jvm_args.txt"
    if reset_config or not jvm_args.exists():
        jvm_args.write_text("-Xms2G -Xmx4G -XX:+UseG1GC\n", encoding="utf-8")

    props = server_dir / "server.properties"
    if reset_config or not props.exists():
        props.write_text(
            "\n".join(
                [
                    "server-port=25599",
                    "online-mode=false",
                    "view-distance=6",
                    "simulation-distance=6",
                    "spawn-protection=0",
                    "max-tick-time=-1",
                    "enable-rcon=false",
                    "motd=CDPR Headless Test Server",
                    "",
                ]
            ),
            encoding="utf-8",
        )


def main() -> int:
    default_source = detect_default_source()
    env_target = os.environ.get("CDPR_TEST_SERVER_DIR")

    parser = argparse.ArgumentParser(
        description="Sync CDPR server mods, configs, and scripts to an isolated test server."
    )
    parser.add_argument(
        "--source",
        type=Path,
        default=default_source,
        help="CDPR repo/instance root (defaults to auto-detected repo root)",
    )
    parser.add_argument(
        "--mods-source",
        type=Path,
        default=None,
        help="Directory holding downloaded mod JARs (defaults to <source>/mods)",
    )
    parser.add_argument(
        "--target",
        type=Path,
        default=Path(env_target) if env_target else None,
        help="Test server directory (defaults to CDPR_TEST_SERVER_DIR env var)",
    )
    parser.add_argument(
        "--reset-config",
        action="store_true",
        help="Overwrite eula.txt, user_jvm_args.txt, server.properties, and launcher scripts",
    )
    args = parser.parse_args()

    if args.source is None:
        print("ERROR: --source is required when not running inside a CDPR checkout.", file=sys.stderr)
        return 1
    if args.target is None:
        print("ERROR: pass --target or set CDPR_TEST_SERVER_DIR in the environment.", file=sys.stderr)
        return 1

    source = args.source.resolve()
    target = args.target.resolve()
    if not (source / "mods" / "common").is_dir():
        print(f"ERROR: invalid CDPR source (missing mods/common): {source}", file=sys.stderr)
        return 1

    mods_source = args.mods_source.resolve() if args.mods_source else (source / "mods")
    if not mods_source.is_dir():
        print(f"ERROR: mods directory not found: {mods_source}", file=sys.stderr)
        return 1

    target.mkdir(parents=True, exist_ok=True)
    server_count, client_excluded, dev_core_used, mod_notes = sync_mods(source, mods_source, target / "mods")

    synced_dirs: list[str] = []
    for dirname in ("config", "defaultconfigs", "ldlib", "ldlib2", "tacz", "schematics", "hotai"):
        src_d = source / dirname
        dst_d = target / dirname
        if src_d.is_dir():
            c, r = mirror_tree(src_d, dst_d)
            synced_dirs.append(f"{dirname}/ (copied={c}, removed={r})")
        elif dst_d.is_dir():
            shutil.rmtree(dst_d)

    kubejs_src = source / "kubejs"
    if kubejs_src.is_dir():
        c, r = mirror_tree(kubejs_src, target / "kubejs", exclude_top_dirs={"assets", ".probe"})
        synced_dirs.append(f"kubejs/ [excl assets,.probe] (copied={c}, removed={r})")

    for root_side in ("common", "server"):
        overlay = source / "roots" / root_side
        if overlay.is_dir():
            files = [p for p in overlay.rglob("*") if p.is_file()]
            if files:
                for p in files:
                    rel = p.relative_to(overlay)
                    copy_if_changed(p, target / rel)
                synced_dirs.append(f"roots/{root_side}/ ({len(files)} files)")

    ensure_test_defaults(target, source, args.reset_config)

    print("=== CDPR Headless Test Server Sync Summary ===")
    print(f"Source        : {source}")
    print(f"Mods cache    : {mods_source}")
    print(f"Target server : {target}")
    print(f"Server JARs   : {server_count} ({'; '.join(mod_notes)})")
    print(f"Client excl.  : {client_excluded} client-only mods verified absent")
    if dev_core_used:
        print(f"Dev Core JAR  : {dev_core_used}")
    print("Synced dirs   :")
    for line in synced_dirs:
        print(f"  - {line}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
