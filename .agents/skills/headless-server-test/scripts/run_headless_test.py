#!/usr/bin/env python3
"""Launch a synced CDPR NeoForge dedicated server headlessly, run optional commands
and /reload, stop cleanly, and print a structured log & KubeJS/Mixin summary.
"""

from __future__ import annotations

import argparse
import os
import queue
import re
import shutil
import subprocess
import sys
import threading
import time
from pathlib import Path

DONE_RE = re.compile(r'Done \([^)]+\)! For help, type "help"')
VAR_NEOFORGE_RE = re.compile(r"^\s*NEOFORGE_VERSION\s*=\s*([^\s#]+)", re.MULTILINE)


def resolve_args_file(server_dir: Path, explicit_version: str | None) -> Path:
    args_name = "win_args.txt" if os.name == "nt" else "unix_args.txt"
    nf_root = server_dir / "libraries" / "net" / "neoforged" / "neoforge"

    if explicit_version:
        return nf_root / explicit_version / args_name

    vars_file = server_dir / "variables.txt"
    if vars_file.is_file():
        m = VAR_NEOFORGE_RE.search(vars_file.read_text(encoding="utf-8", errors="replace"))
        if m:
            candidate = nf_root / m.group(1) / args_name
            if candidate.is_file():
                return candidate

    matches = sorted(nf_root.glob(f"*/{args_name}"))
    if len(matches) == 1:
        return matches[0]
    if len(matches) > 1:
        raise FileNotFoundError(
            f"Multiple NeoForge versions installed under {nf_root}; pass --neoforge-version."
        )
    return nf_root / "<version>" / args_name


def stream_reader(pipe, out_queue: queue.Queue[str]) -> None:
    try:
        for raw in iter(pipe.readline, ""):
            out_queue.put(raw.rstrip("\r\n"))
    finally:
        try:
            pipe.close()
        except OSError:
            pass


def drain_lines(
    q: queue.Queue[str],
    all_lines: list[str],
    until_regex: re.Pattern[str] | None = None,
    timeout: float = 10.0,
    quiet_after: float | None = None,
) -> tuple[bool, list[str]]:
    captured: list[str] = []
    start = time.monotonic()
    last_rx = start
    while True:
        now = time.monotonic()
        if now - start > timeout:
            return False, captured
        if quiet_after is not None and now - last_rx >= quiet_after and captured:
            return True, captured
        try:
            line = q.get(timeout=0.25)
        except queue.Empty:
            if quiet_after is not None and time.monotonic() - last_rx >= quiet_after:
                return True, captured
            continue
        last_rx = time.monotonic()
        all_lines.append(line)
        captured.append(line)
        if until_regex and until_regex.search(line):
            return True, captured


def tail_matching(
    path: Path,
    patterns: tuple[str, ...],
    limit: int = 30,
    ignore: tuple[str, ...] = (),
) -> list[str]:
    if not path.is_file():
        return []
    hits: list[str] = []
    for line in path.read_text(encoding="utf-8", errors="replace").splitlines():
        low = line.lower()
        if any(ig in low for ig in ignore):
            continue
        if any(p in low for p in patterns):
            hits.append(line)
    return hits[:limit]


def send_cmd(proc: subprocess.Popen[str], cmd: str) -> None:
    assert proc.stdin is not None
    proc.stdin.write(cmd.strip() + "\n")
    proc.stdin.flush()


def main() -> int:
    env_server = os.environ.get("CDPR_TEST_SERVER_DIR")
    parser = argparse.ArgumentParser(description="Headless NeoForge dedicated server test runner for CDPR.")
    parser.add_argument(
        "--server-dir",
        type=Path,
        default=Path(env_server) if env_server else None,
        help="Test server directory (defaults to CDPR_TEST_SERVER_DIR env var)",
    )
    parser.add_argument(
        "--neoforge-version",
        default=None,
        help="NeoForge version under libraries/net/neoforged/neoforge (defaults to variables.txt or auto-detect)",
    )
    parser.add_argument("--fresh-world", action="store_true", help="Delete world/ before starting")
    parser.add_argument("--timeout", type=int, default=300, help="Boot timeout in seconds (default 300)")
    parser.add_argument("--reload", action="store_true", help="Run /reload after Done")
    parser.add_argument("--cmd", action="append", default=[], help="Console command (without leading /) to run after Done")
    parser.add_argument("--cmd-wait", type=float, default=3.5, help="Quiet seconds after each command (default 3.5)")
    args = parser.parse_args()

    if args.server_dir is None:
        print("ERROR: pass --server-dir or set CDPR_TEST_SERVER_DIR in the environment.", file=sys.stderr)
        return 1

    sdir = args.server_dir.resolve()
    try:
        args_file = resolve_args_file(sdir, args.neoforge_version)
    except FileNotFoundError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    if not args_file.is_file():
        print(f"ERROR: NeoForge server not installed (missing {args_file})", file=sys.stderr)
        return 1

    rel_args = args_file.relative_to(sdir).as_posix()

    if args.fresh_world:
        world_dir = sdir / "world"
        if world_dir.exists():
            shutil.rmtree(world_dir)
            print(f"[runner] Deleted {world_dir}")

    crash_dir = sdir / "crash-reports"
    pre_crashes = {p.name for p in crash_dir.glob("crash-*.txt")} if crash_dir.is_dir() else set()

    cmd = ["java", "@user_jvm_args.txt", f"@{rel_args}", "nogui"]
    print(f"[runner] Starting: {' '.join(cmd)} in {sdir}")
    t0 = time.monotonic()

    proc = subprocess.Popen(
        cmd,
        cwd=str(sdir),
        stdin=subprocess.PIPE,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
        encoding="utf-8",
        errors="replace",
        bufsize=1,
    )

    q: queue.Queue[str] = queue.Queue()
    t = threading.Thread(target=stream_reader, args=(proc.stdout, q), daemon=True)
    t.start()

    all_lines: list[str] = []
    booted = False
    timed_out = False

    deadline = t0 + args.timeout
    while time.monotonic() < deadline:
        if proc.poll() is not None and q.empty():
            break
        try:
            line = q.get(timeout=0.3)
        except queue.Empty:
            continue
        all_lines.append(line)
        if DONE_RE.search(line):
            booted = True
            break
    else:
        timed_out = True

    boot_elapsed = time.monotonic() - t0
    command_outputs: list[tuple[str, list[str]]] = []

    if booted:
        drain_lines(q, all_lines, timeout=2.0, quiet_after=0.8)

        if args.reload:
            print("[runner] Sending: reload")
            send_cmd(proc, "reload")
            _, reload_out = drain_lines(
                q,
                all_lines,
                until_regex=re.compile(r"Reloaded with no KubeJS errors|KubeJS.*errors|Reload complete|Server script reload complete", re.I),
                timeout=60.0,
                quiet_after=4.0,
            )
            _, more = drain_lines(q, all_lines, timeout=5.0, quiet_after=2.0)
            command_outputs.append(("reload", reload_out + more))

        for raw_cmd in args.cmd:
            clean = raw_cmd.lstrip("/")
            print(f"[runner] Sending: {clean}")
            send_cmd(proc, clean)
            _, cmd_out = drain_lines(q, all_lines, timeout=max(20.0, args.cmd_wait + 15.0), quiet_after=args.cmd_wait)
            command_outputs.append((clean, cmd_out))

        print("[runner] Sending: stop")
        send_cmd(proc, "stop")
        stop_deadline = time.monotonic() + 60.0
        while time.monotonic() < stop_deadline:
            if proc.poll() is not None and q.empty():
                break
            try:
                all_lines.append(q.get(timeout=0.3))
            except queue.Empty:
                continue
        if proc.poll() is None:
            print("[runner] Server did not stop within 60s; terminating forcefully.")
            proc.kill()
            proc.wait(timeout=10)
    else:
        if timed_out:
            print(f"[runner] Boot timed out after {args.timeout}s; terminating.")
            proc.kill()
        proc.wait(timeout=15)
        while not q.empty():
            all_lines.append(q.get_nowait())

    rc = proc.returncode
    post_crashes = sorted({p.name for p in crash_dir.glob("crash-*.txt")} - pre_crashes) if crash_dir.is_dir() else []

    latest_log = sdir / "logs" / "latest.log"
    kjs_startup = sdir / "logs" / "kubejs" / "startup.log"
    kjs_server = sdir / "logs" / "kubejs" / "server.log"

    mixin_errors = tail_matching(latest_log, ("mixinapplyerror", "invalidinjection", "critical injection failure", "failed to read mixin", "mixin transformation"), limit=25)
    fatal_lines = tail_matching(latest_log, ("/fatal]", "encountered an error during the", "failed to load registries", "exception preparing crash report", "this crash report has been saved"), limit=25)
    datapack_errors = tail_matching(latest_log, ("biome_modifier", "parsing error", "couldn't parse data", "failed to load element", "missed input", "tag_not_found", "unbound value"), limit=30)
    kjs_startup_errs = tail_matching(kjs_startup, ("[err", "error", "exception", "failed"), limit=25, ignore=("with 0 errors", "reloaded with no kubejs errors"))
    kjs_server_errs = tail_matching(kjs_server, ("[err", "error", "exception", "failed"), limit=25, ignore=("with 0 errors", "with 0 failed recipes", "reloaded with no kubejs errors"))

    print("\n================ HEADLESS TEST REPORT ================")
    print(f"Booted to Done : {booted} ({boot_elapsed:.1f}s)")
    print(f"Exit code      : {rc}")
    print(f"New crash files: {post_crashes}")
    print(f"Mixin errors   : {len(mixin_errors)}")
    print(f"Fatal errors   : {len(fatal_lines)}")
    print(f"Datapack warns : {len(datapack_errors)}")
    print(f"KJS startup err: {len(kjs_startup_errs)}")
    print(f"KJS server err : {len(kjs_server_errs)}")

    if command_outputs:
        print("\n--- Command Outputs ---")
        for c, lines in command_outputs:
            print(f"$ {c}")
            for line in lines:
                print(f"  {line}")

    for title, items in [
        ("Fatal / Crash Lines", fatal_lines),
        ("Mixin Errors", mixin_errors),
        ("Datapack / Worldgen Parse Errors", datapack_errors),
        ("KubeJS Startup Errors", kjs_startup_errs),
        ("KubeJS Server Errors", kjs_server_errs),
    ]:
        if items:
            print(f"\n--- {title} ---")
            for line in items:
                print(f"  {line}")

    if not booted or post_crashes or rc not in (0, None):
        print("\n--- Tail of Console Output (last 40 lines) ---")
        for line in all_lines[-40:]:
            print(f"  {line}")
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
