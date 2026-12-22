# Agent Notes

Create Delight Project Rebirth is a bkmpw-managed Minecraft 1.21.1 modpack. Java 21 and the NeoForge version in [the pack template](pack/pack.toml) must match the launchers, server variables and examples.

- For repository layout, shared configs or contribution checks, read the [developer guide](docs/DevGuide.md).
- For mod metadata, file synchronization, integrity manifests or exports, follow the [packwiz-modpack skill](.agents/skills/packwiz-modpack/SKILL.md). Use the root devtool for the current platform. Track descriptors, templates and `.packwizignore`. Keep downloaded JARs, pack-management binaries, generated root files, worlds and server runtime state out of Git.
- For server-side verification (Java/Mixin, configs, datapacks, worldgen, biomes/structures/entities, loot, tags, KubeJS `startup_scripts`/`server_scripts`), default to autonomous headless testing on the isolated server (`CDPR_TEST_SERVER_DIR`) following the [headless-server-test skill](.agents/skills/headless-server-test/SKILL.md).
- For client-side KubeJS (`client_scripts`/Ponder loading and resource reload), run the [headless-server-test skill's](.agents/skills/headless-server-test/SKILL.md) automated offline static check and isolated client smoke test (`CDPR_TEST_CLIENT_DIR`) before asking for manual testing; leave only in-game rendering, GUI/visual aesthetics, shaders, JEI layout, and interactive client-only gameplay to the user.
- For recipe IDs, schemas or reloads, read the [KubeJS guide](docs/development/kubejs.md).
- For legacy ports, consult the [migration procedure](docs/migration/README.md) and [current status](docs/migration/status.md). `CDPR_LEGACY_REPO` is a read-only reference. Cleanup applies only to the designated `CDPR_0488_SOURCE` working copy after its scope and backup are verified.
- For documents, use the [documentation convention and path variables](docs/README.md). Read actual machine paths from the ignored `docs/local/paths.md` when the task needs them.
- For launcher deployment, use the [installation guide](docs/install/README.md). For tags, CI or publishing, use the [release guide](docs/release/README.md).
