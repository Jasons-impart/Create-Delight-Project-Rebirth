---
name: headless-server-test
description: Tiered verification for a Create Delight Project Rebirth (CDPR) checkout — fast static/syntax checks for small edits (Tier 0–1), batched isolated headless NeoForge server boot/reload (CDPR_TEST_SERVER_DIR, Tier 2) and offline client KubeJS smoke (CDPR_TEST_CLIENT_DIR, Tier 3) for complex changes or accumulated batches / pre-release checks.
---

# Headless Server Testing

Use an isolated dedicated server directory (`CDPR_TEST_SERVER_DIR`) outside the pack repository and separate from any legacy 1.20.1 test server. Never commit server runtime files (`world/`, `logs/`, `libraries/`, `mods/*.jar`, `eula.txt`, `server.properties`).

## Tiered Verification Policy (Match Depth to Change Size)

Choose the lowest tier that honestly covers the change. Do not boot the server or client for every small edit; accumulate small changes into a batch or defer the heavy boot to the next complex change / pre-release sweep.

| Tier | Applies to | Time | Required checks |
| --- | --- | --- | --- |
| **Tier 0 — Format / Text / Schema Only** | Pure docs (`docs/`), comments, language files (`lang/*.json`, quest lang `.snbt`), formatting-only edits, removing dead/unused files | `<5s`, **NO server/client boot** | JSON/SNBT syntax, LF/no-BOM, `git diff --check`, `devtool check` if pack metadata/docs rules apply |
| **Tier 1 — Fast Static & Syntax Check** | Simple KubeJS `server_scripts` recipe/tag/loot tweaks using existing schemas and verified IDs; minor `client_scripts` tooltip/JEI-hide tweaks; simple config value edits; FTB Quests reward/text edits; trivial 1–5 line follow-up fixes right after a passing full run | `<10s`, **NO server/client boot by default** | `node --check`; `run_client_kubejs_smoke.py --static-only` (global-write + client syntax); scoped `npm run format:js:check`; JSON/SNBT balance & ID verification against installed JARs; optional Node mock-eval for data scripts |
| **Tier 2 — Headless Dedicated Server** | Java/Mixin or Core JAR changes; adding/upgrading/removing mods (`.pw.toml`); new/modified `startup_scripts`; new `Java.loadClass` / Rhino reflection / custom event handlers; new/modified KubeJS recipe schemas; new/edited datapacks (Tetra modules/improvements/schematics, worldgen, biomes, structures, dimensions, major LootJS rewrites); a consolidated batch of accumulated Tier-1 changes or pre-release verification | `~50–90s`, `CDPR_TEST_SERVER_DIR` | Step 1 sync + Step 2 headless boot/`/reload`/commands per pass criteria. Use `--fresh-world` **ONLY** for worldgen/biome/structure/dimension changes |
| **Tier 3 — Isolated Offline Client Smoke** | `client_scripts` (new scripts, Ponder scenes, complex client reflection), `startup_scripts`, mods (`.pw.toml`), pack integrity manifest, or Core JAR changed; pre-release consolidated sweep | `~65s`, `CDPR_TEST_CLIENT_DIR` | Step 3 Layer 1 `--static-only` + Layer 2 offline client smoke. Skip Layer 2 client boot for pure `server_scripts`, datapack, server-config or quest-only changes (Layer 1 suffices) |

**Batching rule (Tier 1):** Accumulate multiple Tier-1 changes into one consolidated Tier-2/3 test run, or defer the heavy boot until the next Tier-2/3 complex change or pre-release sweep — do NOT boot the server for every single small recipe edit.

**Follow-up & Re-test Rule:** Once Tier 2/3 passes on a branch, subsequent small review fixes (docs, dead-file removal, 1–2 line guard/typo fixes without new schemas/modules/Java reflection) only need Tier 0/1 static verification.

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

## Step 3 — Automated Client KubeJS Verification (Static + Isolated Offline Client Smoke)

Run [run_client_kubejs_smoke.py](scripts/run_client_kubejs_smoke.py) for client-side KubeJS (`client_scripts/`, `startup_scripts/`, Ponder scripts). It never modifies the real client instance (`saves/`, `options.txt`, logs, launcher accounts) and rejects overlapping `--smoke-dir`/`--instance`/`--source` paths.

Resolve the machine paths from `docs/local/paths.md`:

| Env var / flag | Purpose |
| --- | --- |
| `CDPR_CLIENT_INSTANCE_DIR` / `--instance` | Real client instance root (contains `<version>.json`, `mods/`, `natives-*/`); read-only source of configs/natives/mods |
| `CDPR_TEST_CLIENT_DIR` / `--smoke-dir` | Isolated working directory passed as `--gameDir` for the smoke run |
| `CDPR_MC_ROOT` / `--mc-root` (optional) | Minecraft root containing `libraries/` and `assets/`; inferred from `--instance` parent-of-parent when omitted |
| `CDPR_JAVA21_BIN` / `--java` (optional) | Path to a **Java 21** executable; defaults to Java 21 `JAVA_HOME` or `java` on `PATH` |

### Layer 1 — Fast Static Check (`<2s`)

```sh
python .agents/skills/headless-server-test/scripts/run_client_kubejs_smoke.py --source . --static-only
```

- Scans all `.js` files under `<source>/kubejs/client_scripts/` and `<source>/kubejs/server_scripts/` after stripping comments (preserving string literals and line numbers) for illegal KubeJS 7 writes to read-only `global` (`global.x = ...` / compound assignments / `++`/`--`, `global[...] = ...`, `delete global...`, `Object.assign/defineProperty(global, ...)`, `Reflect.set(global, ...)`), printing `path:line: snippet`.
- Runs `node --check` on every `.js` file under `<source>/kubejs/client_scripts/` when `node` is on `PATH` (prints a skipped notice otherwise).
- Exits `0` only with `0` global-write violations and `0` `node --check` failures. The same check runs automatically before Layer 2 unless `--skip-static` is passed.

### Layer 2 — Isolated Offline Client Smoke (`~65s`)

```sh
python .agents/skills/headless-server-test/scripts/run_client_kubejs_smoke.py \
  --source . \
  --instance "$CDPR_CLIENT_INSTANCE_DIR" \
  --smoke-dir "$CDPR_TEST_CLIENT_DIR" \
  --java "$CDPR_JAVA21_BIN"
```

- Optional `--dry-run` validates version JSONs, classpath/module-path jars, natives, assets, and resolved arguments without touching `--smoke-dir` or launching Java. `--version-json` / `--natives-dir` override auto-discovery of `<instance>/<instance>.json` and the matching `natives-*` directory.
- Prepares `--smoke-dir` with a `mods/` junction (`mklink /J` on Windows, symlink on POSIX), a mirrored `kubejs/` tree from `--source`, copied instance configs/natives/`log4j2.xml`, cleared `logs/` + `crash-reports/`, and an empty `saves/`; link-safe removal never recurses into the real `mods/` target.
- Refuses to wipe a non-empty `--smoke-dir` unless it contains the `.cdpr-client-smoke` marker; the marker is written during preparation (never on `--dry-run`), so point `--smoke-dir` at an empty/dedicated directory or create the marker to intentionally reuse an existing smoke dir.
- Launches offline with identity `CDPRBot` (zeroed UUID, `--accessToken 0`, `--userType legacy`), and appends the inherited base jar (e.g. `1.21.1.jar`) to `-DignoreList=` to avoid a BootstrapLauncher duplicate-module collision with `minecraft`.
- Polls `logs/kubejs/startup.log`, `logs/kubejs/client.log`, the `Client resource reload complete!` marker, and `crash-reports/` every 2 s; after completion it flushes for 2 s then unconditionally kills the whole JVM process tree (`taskkill /PID <pid> /T /F` on Windows, process-group `SIGTERM`/`SIGKILL` on POSIX).
- Pass criteria (all 7 required): both startup and client KubeJS summaries matched; startup `loaded == total > 0`; client `loaded == total > 0`; `0` script errors in both; no `[ERROR]` lines in either KubeJS log; `Client resource reload complete!` present; zero crash reports.

Notes:
- The Windows HMCL NeoForge 1.21.1 client layout is live-verified (~65.9 s PASS on PR #334). Other layouts may need `--mc-root`/`--version-json`/`--natives-dir` overrides.
- If the default `JAVA_HOME` is Java 17, point `CDPR_JAVA21_BIN` or `--java` at JDK 21; the script verifies the Java major version before launching.

## Scope Boundary

Apply this skill according to the Tiered Verification Policy above: match the verification depth to the change size/risk, run Tier 0/1 static checks for small low-risk edits, and reserve full Step 1–3 headless server and isolated offline client boots for complex/high-risk changes (Tier 2/3), consolidated batches of accumulated Tier-1 changes, and pre-release sweeps. Within the selected tier, default to automating everything testable (boot, `/reload`, Mixin/Java behavior, configs, datapacks, worldgen, biomes, structures, `forceload` chunk entities, loot, tags, KubeJS `startup_scripts`/`server_scripts` on the server; `kubejs/client_scripts/` loading, Ponder scripts and client resource reload via Step 3), and only ask the user to manually test items automated verification cannot cover.

Headless server and isolated offline client smoke verification do **not** cover in-game rendering, Curios/GUI overlays and visual aesthetics, shaderpacks, resourcepacks, JEI visual layout, or interactive client-only gameplay. Report remaining visual/interactive client checks separately when handing off.
