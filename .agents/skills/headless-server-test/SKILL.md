---
name: headless-server-test
description: Sync a Create Delight Project Rebirth checkout into an isolated dedicated server directory (CDPR_TEST_SERVER_DIR) with packwiz side-filtering and run headless NeoForge server boot, /reload, command, and log verification checks. Use when validating server-side mod, Mixin, config, datapack, worldgen, or KubeJS changes before client testing or merging PRs.
---

# Headless Server Testing

Use an isolated dedicated server directory (`CDPR_TEST_SERVER_DIR`) outside the pack repository and separate from any legacy 1.20.1 test server. Never commit server runtime files (`world/`, `logs/`, `libraries/`, `mods/*.jar`, `eula.txt`, `server.properties`).

## Prerequisites & Path Resolution

1. Ensure **Java 21** and **Python 3.10+** are available on `PATH`.
2. Resolve `CDPR_TEST_SERVER_DIR` from the ignored `docs/local/paths.md` (or pass `--target` / `--server-dir` explicitly), following [docs/README.md](../../../docs/README.md).
3. Read the target NeoForge version from [pack/pack.toml](../../../pack/pack.toml) / [pack/variables.txt](../../../pack/variables.txt).

## One-Time NeoForge Server Bootstrap

If `libraries/net/neoforged/neoforge/<version>/{win_args.txt,unix_args.txt}` does not yet exist in `CDPR_TEST_SERVER_DIR`:

1. Download `neoforge-<version>-installer.jar` from `NEOFORGE_INSTALLER_URL` in [pack/variables.txt](../../../pack/variables.txt).
2. Inside `CDPR_TEST_SERVER_DIR`, run:
   ```sh
   java -jar neoforge-<version>-installer.jar --installServer
   ```
   - **Proxy note**: Java does not automatically read `HTTP_PROXY` / `HTTPS_PROXY` environment variables. If behind a local proxy, pass Java proxy properties explicitly:
     ```sh
     java -Dhttp.proxyHost=127.0.0.1 -Dhttp.proxyPort=<port> -Dhttps.proxyHost=127.0.0.1 -Dhttps.proxyPort=<port> -jar neoforge-<version>-installer.jar --installServer
     ```

## Step 1 — Sync Server Files

Run [sync_server.py](scripts/sync_server.py) from the pack repository (or worktree) against `CDPR_TEST_SERVER_DIR`:

```sh
python .agents/skills/headless-server-test/scripts/sync_server.py --source . --target "$CDPR_TEST_SERVER_DIR"
```

Useful options:
- `--mods-source <DIR>`: Directory holding downloaded JARs when syncing from a clean Git worktree that has descriptors (`mods/*/*.pw.toml`) without local `mods/*.jar` binaries.
- `--reset-config`: Overwrite `eula.txt`, `user_jvm_args.txt`, `server.properties`, and launcher scripts in the target server directory with test defaults.
- When `--target` is omitted, `CDPR_TEST_SERVER_DIR` from the environment is used.

Side-filtering & sync rules enforced by `sync_server.py`:
- Resolves and copies `mods/common/*.pw.toml` + `mods/server/*.pw.toml` JARs only, then verifies all `mods/client/*.pw.toml` JARs are absent.
- Supports a single-match `createdelightcore-*.jar` local dev build fallback when testing an unpublished Core build against `mods/common/create-delight-core.pw.toml`.
- Mirrors `config/`, `defaultconfigs/`, `ldlib/`, `ldlib2/`, `tacz/`, `schematics/`, `hotai/`, `kubejs/` (excluding `assets/` and `.probe/`), and `roots/common/` + `roots/server/`.
- Excludes client-only directories (`minemenu/`, `resourcepacks/`, `shaderpacks/`).
- Avoid running `devtool.bat export-server` merely for local headless checks because it mutates tracked/ignored pack artifacts in the working copy.

## Step 2 — Headless Boot, Reload & Command Verification

Run [run_headless_test.py](scripts/run_headless_test.py):

```sh
python .agents/skills/headless-server-test/scripts/run_headless_test.py --server-dir "$CDPR_TEST_SERVER_DIR" --fresh-world --reload --cmd "list"
```

Flags:
- `--fresh-world`: Delete `world/` before booting. Required when validating worldgen, biome tags, biome modifiers, dimensions, or structure placement changes.
- `--reload`: Send `reload` after server `Done` to verify KubeJS server script and datapack hot-reload cleanly.
- `--cmd "..."`: Repeatable console command (without leading `/`) executed after `Done` (and after `--reload` if set), followed by clean `stop`.
- `--cmd-wait <sec>`: Quiet wait window after each command (default `3.5`).
- `--neoforge-version <ver>`: Optional override; otherwise read from `<server-dir>/variables.txt` or auto-detected from `libraries/net/neoforged/neoforge/*/`.

Pass criteria:
- `Booted to Done : True` and clean `stop` (`Exit code : 0`)
- `New crash files: []`
- `Mixin errors : 0`, `Fatal errors : 0`, `Datapack warns : 0`, `KJS startup err: 0` (also inspect `KJS server err`)
- Expected command outputs verified in the printed `Command Outputs` section

## Scope Boundary

Default to verifying everything testable server-side (boot, `/reload`, Mixin/Java behavior, configs, datapacks, worldgen, biomes, structures, `forceload` chunk entities, loot, tags, KubeJS `startup_scripts`/`server_scripts`) autonomously via this skill, and only ask the user to manually test items headless verification cannot cover.

Headless dedicated server verification does **not** cover client-side rendering, Curios/GUI overlays, shaderpacks, resourcepacks, JEI client displays, or `mods/client/` behavior. Report remaining client visual checks separately when handing off.
