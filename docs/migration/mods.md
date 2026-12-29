# 逐模组迁移与缺失清单

核对日期 **2026-11-25**（Wave 2A 更新 **2026-12-29**；Wave 2B 接入 OneEnoughValue；Wave 3 接入 Farmer’s Respite 与 Cosmopolitan），目标 Minecraft **1.21.1 / NeoForge**，包源码 `05e5d52`。本页合并旧《未安装 mod 清单》和《模组迁移与替代方案跟进》的全部独立条目，并补入已决定移除的 Ad Astra。

包内状态按描述符及[预期 mod ID 清单](../../kubejs/config/createdelight_pack_integrity_expected.json)核对。候选链接指向具体发布文件；“CF 原项目”表示本次在该项目按游戏版本和加载器过滤未查到匹配文件。未确认来源的条目保留待核。采用、挂起和放弃按项目已有记录填写；候选仍需在隔离实例验证。

## 未接入，已有目标版本或替代候选（1 项）

| 旧模组或 ID | 包内状态 | 解决办法与剩余事项 | 核对依据 |
| --- | --- | --- | --- |
| `createrailwaysnavigator` | 挂起 / 暂缓（HOLD） | 有 NeoForge 构建；原调查提示列车导航可能影响性能，Wave 2A 保持挂起，待实际线路与性能验收后再决定是否采用。 | [createrailwaysnavigator-neoforge-1.21.1-beta-0.10.0-C6.jar](https://www.curseforge.com/minecraft/mc-mods/create-railways-navigator/files/8974254) |

## 未接入或只完成部分替代（10 项）

| 旧模组或 ID | 包内状态 | 解决办法与剩余事项 | 核对依据 |
| --- | --- | --- | --- |
| `alex_cave_addon` | 未接入 | 本包已用 Alex’s Caves Up；旧附属须验证新命名空间与 API。 | [CF 原项目](https://www.curseforge.com/minecraft/mc-mods/alex-cave-addon) |
| `create_oppenheimered` | 未接入 | 当前脚本只在检测到旧模组时修改其配方。旧记录建议用 KubeJS 自行实现所需部分，具体保留哪些配方待定。 | [可选配方分支](../../kubejs/server_scripts/mods/alexscavesup/recipes.js) · [CF 原项目](https://www.curseforge.com/minecraft/mc-mods/create-oppenheimered) |
| `curiouslanterns` | 部分承接（待实机验收） | Radiant Gear: Reforged 5.0.0 已接入并桥接 Curios 9.5.1 + LambDynamicLights 4.8.12；旧 Curious Lanterns 专属功能/行为待实机核对，NeoForged 备用未选用。 | [radiantgear.pw.toml](../../mods/common/radiantgear.pw.toml) |
| `display` | 身份待核 | 旧清单指向 `display-1.0.2-forge-1.20.1.jar`；当前有 Display Delight（`displaydelight`），两者身份或功能等效性待核。 | 旧清单；未确认匹配发布文件 |
| `festival_delicacies` | 部分已替代；挂起 / 暂缓（HOLD） | 白菜、茄子、茴香、韭菜种子交易与结构战利品种子已改用 Dumplings Delight、Neapolitan 与 Cultural Delights；其余节日料理 Wave 2A 保持挂起，暂无整体替代决定。 | [CF 原项目](https://www.curseforge.com/minecraft/mc-mods/festival-delicacies) |
| `just_enough_couriers` | 不再需要 / 已替代 | 纸飞机物流的远程终端已经能下单包裹，预期不再需要 `just_enough_couriers`。 | [CF 原项目](https://www.curseforge.com/minecraft/mc-mods/just-enough-couriers) |
| `lucent` | 未接入 | 动态光源后端仍待选型；需与饰品及渲染组合验证。 | [CF 原项目](https://www.curseforge.com/minecraft/mc-mods/lucent) |
| `nethervinery` | 未接入 | Vinery 本体已在包内；下界两种葡萄种子交易仍挂起。 | [CF 原项目](https://www.curseforge.com/minecraft/mc-mods/lets-do-nethervinery) |
| `tetracelium` | 部分替代（Core+包侧已完成） | Tetra 本体已接入；Core+包侧等效承接已在 [PR #378](https://github.com/Jasons-impart/Create-Delight-Project-Rebirth/pull/378) + [Core PR #233](https://github.com/Jasons-impart/Create-Delight-Core/pull/233) 完成（含刀模块与 `tetracelium_glyphs.png`，缺依赖 `cherry_iron_knife` 放弃），Core `v2.0.0.11+1.21.1` 已发布并同步描述符（`v2.0.0.0-test8`），待客户端验收。 | [CF 原项目](https://www.curseforge.com/minecraft/mc-mods/tetracelium) |
| `vvaddon` | 等效实现已合并 | Core [PR #233](https://github.com/Jasons-impart/Create-Delight-Core/pull/233)（纯 Java 机制、5 个物品、实体/渲染器/音效、语言、Mixins 与 4 个客户端 `stat_bars`）+ 包侧 [PR #378](https://github.com/Jasons-impart/Create-Delight-Project-Rebirth/pull/378) 及包内 `kubejs/data/tetra/` 的 35 份数据包 JSON（20 份词条/改良 + 14 份模块覆写 + 合并 `sword/heavy_blade.json`）已完成等效实现与合并 Tier-2/3 冒烟，Core `v2.0.0.11+1.21.1` 已发布并同步描述符（`v2.0.0.0-test8`），待客户端验收。 | 旧清单；未确认匹配发布文件 |

## 已决定不加入、退出、重写或仅保留占位（21 项）

| 旧模组或 ID | 包内状态 | 解决办法与剩余事项 | 核对依据 |
| --- | --- | --- | --- |
| `acceleratedrendering` | 已决定不加入 | Wave 2A 决定排除客户端加速渲染改写，不接入该候选；继续以现有 Sodium + Iris 组合验证渲染。 | [acceleratedrendering-1.0.16-1.21.1-alpha.jar](https://www.curseforge.com/minecraft/mc-mods/accelerated-rendering/files/9654337) |
| `ad_astra` | 退出范围 | 已决定移除，依赖旧材料的失效交易退出迁移队列。 | [范围决定](status.md) |
| `advancements_tracker` | 已决定不加入 | Wave 2A 决定排除旧成就追踪 UI 需求，不接入该模组，也不另造替代。 | [CF 原项目](https://www.curseforge.com/minecraft/mc-mods/advancements-tracker) |
| `botarium` | 已决定不加入 | Wave 2A 决定排除该库；当前无必需调用方，后续仅在实际模组依赖时重新评估。 | [CF 原项目](https://www.curseforge.com/minecraft/mc-mods/botarium) |
| `cave_delight` | 退出范围 | 无 1.21.1 候选，2026-12-24 P9 决定退出范围并清理 0488 残留。 | [CF 原项目](https://www.curseforge.com/minecraft/mc-mods/cave-delight) |
| `dreadsteel` | 同 ID 占位 | Core 提供同 ID 占位；维护者已决定占位即最终形态，完整装备属性、技能和染色退出范围。 | [范围决定](status.md) |
| `endergetic` | 退出范围 | 无 1.21.1 候选，2026-12-24 P9 决定退出范围并清理 0488 残留。 | [CF 原项目](https://www.curseforge.com/minecraft/mc-mods/endergetic) |
| `endertrigon` | 已决定不加入 | Wave 2A 决定排除该非官方末影龙战斗改写，不迁入其战斗行为。 | [Ender Trigon Unofficial](https://www.curseforge.com/minecraft/mc-mods/ender-trigon-unofficial/files/9753341) |
| `ftbquestlocalizer` | 旧任务重写 | 旧任务体系重写；新版任务依设计选择本地化工具。 | [范围决定](status.md) |
| `kinetic_pixel` | 退出范围 | 整体丢弃；Create Armorer 配方与任务占位已迁出，`graycotton` / `graycotton_seed` 与 `artemisia_argyi` / `mugwort` 已由 Core `2.0.0.12+1.21.1` 自写注册并恢复配方/交易/任务。 | [范围决定](status.md) |
| `moestweaks` | 已决定不加入 | Wave 2A 决定排除；当前无具体微调需求，保持原调查的可先排除结论。 | [CF 原项目](https://www.curseforge.com/minecraft/mc-mods/moestweaks) |
| `oceanic_delight` | 退出范围 | 无 1.21.1 候选，2026-12-24 P9 决定退出范围并清理 0488 残留。 | [CF 原项目](https://www.curseforge.com/minecraft/mc-mods/oceanic-delight) |
| `oneenoughitem` | 已决定不加入 | 不安装 OEI 模组；同类物品统一改由 Create Delight Core 的轻量 `ItemUnification` 数据包承载（`kubejs/data/createdelight/createdelightcore/item_unification/`，共 89 条规则 / 107 个源物品；`createdeco:andesite_sheet` 统一到 `vintageimprovements:andesite_sheet`；Wave 3 补回 FR/Cosmo 有效规则 11 条并扩展 2 条咖啡规则，旧 `farmersrespite:tea_seeds` 规则因任务/交易/作物标签冲突保留省略），见[当前迁移状态](status.md)。 | 2026-11-25 维护者决定；[上游目标版本](https://www.curseforge.com/minecraft/mc-mods/one-enough-item/files/9405255) |
| `questsadditions` | 旧任务重写 | 旧任务体系重写；任务扩展由新设计选择。 | [范围决定](status.md) |
| `seasonals` | 退出范围 | 无 1.21.1 候选，2026-12-24 P9 决定退出范围并清理 0488 残留。 | [CF 原项目](https://www.curseforge.com/minecraft/mc-mods/seasonals) |
| `sqlite_jdbc` | 退出范围 | 已决定移除旧 JDBC 依赖。 | [范围决定](status.md) |
| `taczaddon` | 已决定不加入（Wave 2A 兼容性门禁排除） | 候选 `taczaddon-1.1.8.3-fix-neoforge-1.21.1.jar`（CF `1238419` / file `9396629`）在 Tier-2 可加载，但 Tier-3 客户端触发兼容门禁：`[main/ERROR]: [taczaddon] Compatibility gate: BackpackContentsPayload does not match the verified contract (expected static handlePayload(BackpackContentsPayload, IPayloadContext)V, accessor backpackUuid()Ljava/util/UUID;, accessor backpackContents()Lnet/minecraft/nbt/CompoundTag;). Disabled: client Sophisticated backpack cache refresh; startup continues.` 及 `[main/ERROR]: [taczaddon] Sophisticated Backpacks payload binary contract mismatch. The BackpackContentsPayload mixin is skipped and the optional immediate invalidation is unavailable; native sync is unaffected; startup continues.`。按严格门禁移除描述符、`config/taczaddon-client.toml`/`config/taczaddon-common.toml` 及白名单；待 TaCZ 与 Sophisticated Backpacks 契约对齐后再评估。 | [taczaddon-1.1.8.3-fix-neoforge-1.21.1.jar](https://mediafilez.forgecdn.net/files/9396/629/taczaddon-1.1.8.3-fix-neoforge-1.21.1.jar) |
| `trueuuid` | 已决定不加入 | 2026-12-28 用户确认不加入；无 UUID 修复需求。 | [trueuuid-1.3.0-neoforge-1.21.1.jar](https://www.curseforge.com/minecraft/mc-mods/project-1539688/files/8875983) |
| `vintage_kubejs` | 退出范围 | 已决定丢弃旧集成。 | [范围决定](status.md) |
| `world_preview` | 已决定不加入 | 2026-12-28 用户确认不加入；不引入世界预览功能。 | [World Preview NeoForged](https://modrinth.com/mod/world-preview-neoforged-unofficial/version/AQCgiv4K) |
| `zstdnet` | 已决定不加入（由 BandwidthOptimizer 替代） | Wave 2A 不接入 zstdnet，改由 BandwidthOptimizer 5.11.36.185 承担流式 Zstd 网络压缩（内置 TorqueAPI 1.3.3）；Tier-2/3 已验证网络通道与客户端初始化。 | [bandwidth-optimizer.pw.toml](../../mods/common/bandwidth-optimizer.pw.toml) · [zstdnet-1.21.1-neoforge-1.5.0.jar](https://www.curseforge.com/minecraft/mc-mods/zstdnet/files/9044611) |

## 已纳入本体、移植版或替代模组（44 项）

| 旧模组或 ID | 包内状态 | 解决办法与剩余事项 | 核对依据 |
| --- | --- | --- | --- |
| `0world2create` | 已纳入 | 已采用 Refoxed。 | [0world2create-neoforge-1.21.1-1.0.0.jar](../../mods/common/oworld2create-refoxed.pw.toml) |
| `alexscaves` | 已纳入 | 使用 Alex’s Caves Up，保留 alexscavesup 命名空间。 | [alexscavesup-0.1.1.jar](../../mods/common/alexs-caves-up.pw.toml) |
| `alexsdelight` | 已纳入 | 已加入 Alex’s Delight；联动以包内 Alex’s Mobs Up 的实际 ID 验证。 | [alexsdelight-1.6.jar](../../mods/common/alexs-delight.pw.toml) |
| `alexsmobs` | 已纳入 | 使用 Alex’s Mobs Up，保留 alexsmobsup 命名空间。 | [alexsmobsup-0.2.8.jar](../../mods/common/alexs-mobs-up.pw.toml) |
| `always_eat / salwayseat` | 已纳入 | Batch 3 升级至 `1.0.1+1.21.1-neoforge`（Modrinth 项目 [`yasvseig`](https://modrinth.com/mod/yasvseig)），并通过 `#always_eat:blacklist` 排除 Vintage Delight 的 9 个含食用内容的已装罐，避免满饱食时的罐头进食/放置冲突。 | [always-eat.pw.toml](../../mods/common/always-eat.pw.toml) |
| `art_of_forging` | 已纳入 | 采用固定 MIT 镜像发布 `deps-tetra-addons-2026-12-26`（`art_of_forging-1.21.1-1.8.4.jar`），对应 CatMiMi 上游 PR #1/#2 与 fork 分支 `compat/bettercombat-2.4` 的 1.21.1 验证改动；恢复旧 CDR AoF 配方、卷轴、任务、掉落与中文语言，并将锻造钢锭统一到 `art_of_forging:forged_steel_ingot`（旧 `createdelightcore:forged_steel_ingot` 继续保留现有 KJS 1:1 兼容转换，未纳入新的 `ItemUnification` 数据包）。 | [art_of_forging-1.21.1-1.8.4.jar](../../mods/common/art-of-forging.pw.toml) |
| `bandwidthoptimizer` | 已纳入 | Wave 2A 接入 `BandwidthOptimizer-5.11.36.185-neoforge-1.21.1.jar`（CF `1507336` / file `10651750`），替代 zstdnet 承担流式 Zstd 网络压缩，内置 TorqueAPI 1.3.3；Tier-2 网络通道注册与 Tier-3 客户端原生库初始化通过。 | [bandwidth-optimizer.pw.toml](../../mods/common/bandwidth-optimizer.pw.toml) |
| `casualness_delight` | 已纳入 | 已纳入新版本；旧配方引用仍按新版命名空间逐项核对。 | [casualnessdelight-0.6.jar](../../mods/common/casualness-delight.pw.toml) |
| `cobblefordays` | 已纳入 | 采用 Create Cobblestone；原五级造石机出售交易已决定删除。 | [createcobblestone-1.5.0+neoforge-1.21.1-153.jar](../../mods/common/create-cobblestone.pw.toml) |
| `collectorsreap` | 已纳入 | 使用社区移植，直链制品随包维护。 | [collectorsreap-1.21.1-1.5.5.jar](../../mods/common/collectors-reap.pw.toml) |
| `configurable` | 已纳入 | Wave 2A 接入 `configurable-3.5.3+1.21.1-neoforge.jar`（CF `1092048` / file `9191007`），作为 Neruina 3.3.5 的必需配置库（>=3.5.1）；Tier-2 服务端与 Tier-3 客户端配置加载通过。 | [configurable.pw.toml](../../mods/common/configurable.pw.toml) |
| `cosmopolitan` | 已纳入（Wave 3） | 接入 Neo Cosmopolitan `1.5.6`（`cosmopolitan-1.5.6-neoforge-1.21.1.jar`，mods.toml 版本 `1.5.4-1.21.1`，CF `1745625` / file `9273287`；CF 标记为 server-only，描述符强制 `side = "both"`）；因当前 FD `1.3.2` / Supplementaries `3.7.7` 低于其可选范围，在 `config/fml.toml` `[dependencyOverrides]` 加入 `cosmopolitan = ["-farmersdelight", "+farmersdelight", "-supplementaries", "+supplementaries"]`，待 0.4.8.x 之后模组批量升级时复核并清理；脚本、配方 schema、语言、标签、交易与任务占位按 1.21.1 / 1.5.6 核对迁移。 | [Neo Cosmopolitan](https://www.curseforge.com/minecraft/mc-mods/neo-cosmopolitan-modern-port/files/9273287) |
| `create_better_storages` | 已纳入 | 包内采用 Create: Bigger Storage NeoFork。已有存档、库存和旧方块 ID 需单独核对。 | [biggerstorage1.21.1-neoforge-1.0.0.jar](../../mods/common/create-bigger-storage-neofork.pw.toml) |
| `create_utilities_j` | 已纳入 | 已接入，移出缺失队列。 | [Create-Utilities-J-1.21.1-0.3.4+1.21.1.jar](../../mods/common/create-utilities-j.pw.toml) |
| `createbiggerstoragetocreate6` | 旧补丁待核 | 已有 NeoFork 存储本体；旧 Create 6 适配补丁是否仍有独立功能待核。 | [biggerstorage1.21.1-neoforge-1.0.0.jar](../../mods/common/create-bigger-storage-neofork.pw.toml) |
| `createdelightcore` | 已纳入 | 已纳入公开 Core，当前描述符为 `2.0.0.12+1.21.1`（供 `v2.0.0.0-test8`）；[PR #222](https://github.com/Jasons-impart/Create-Delight-Core/pull/222)（流体行为）、[PR #223](https://github.com/Jasons-impart/Create-Delight-Core/pull/223)（Northstar 月壤 `#71`）与 `Core #225`（Collectors Reap 孤立上半果丛防护）的既有修复已并入 Core 历史发布；[PR #229](https://github.com/Jasons-impart/Create-Delight-Core/pull/229)/[PR #231](https://github.com/Jasons-impart/Create-Delight-Core/pull/231) 已合入 `1.21.1`，[PR #232](https://github.com/Jasons-impart/Create-Delight-Core/pull/232)（轻量 OEI）与 [PR #233](https://github.com/Jasons-impart/Create-Delight-Core/pull/233)（Batch D）均已合并至 `1.21.1` 并随 `v2.0.0.11+1.21.1` 发布；Batch 3 配套 [PR #230](https://github.com/Jasons-impart/Create-Delight-Core/pull/230)（81 格包裹修复）、[PR #234](https://github.com/Jasons-impart/Create-Delight-Core/pull/234)（Mbd 经济收敛至 OEV）与 [PR #235](https://github.com/Jasons-impart/Create-Delight-Core/pull/235)（`graycotton`/`artemisia_argyi` 作物注册）均已合并至 `1.21.1` 并随 `v2.0.0.12+1.21.1` 发布、同步描述符；实机客户端验收待执行。Core `2.0.0.12+1.21.1` 冻结期间 `LegacyStructureLoot.java:40-64` 仍与 CDPR `unified_loot.js` 重复向相同的 340 张结构战利品表追加 `createdelightcore_legacy_*` 池；后续 Core 版本需退役 `LegacyStructureLoot`，使 `unified_loot.js` 成为唯一归属。 | [createdelightcore-2.0.0.12-1.21.1.jar](../../mods/common/create-delight-core.pw.toml) |
| `createfluidstuffs` | 已纳入 | 采用 NeoForge 移植版。 | [createfluidstuffs-neoforge-1.2.1.jar](../../mods/common/create-fluid-stuffs-neoforge.pw.toml) |
| `createmetallurgy` | 已纳入 | 已接入。当前配方使用 raw_tungsten、crushed_raw_tungsten、dirty_tungsten_dust、tungsten_dust；旧交易的四个 wolframite 系列 ID 需核对映射。 | [createmetallurgy-1.0.3-1.21.1.jar](../../mods/common/create-metallurgy.pw.toml) |
| `customportalapi` | 已纳入 | 已采用 Custom Portal API Reforged。 | [cpapireforged-neo-1.21.1-1.2.2.jar](../../mods/common/custom-portal-api-reforged.pw.toml) |
| `dumplings_delight` | 已纳入 | 已采用 Rewrapped，多项旧种子与回收交易已迁到对应食材。 | [DumplingsDelightRewrapped-1.21.1-1.4.1.jar](../../mods/common/dumplings-delight-rewrapped.pw.toml) |
| `euphoriapatcher` | 已纳入 | Wave 2A 接入 `EuphoriaPatcher-1.11.8-r5.10.1-neoforge.jar`（CF `915902` / file `10505930`），与 Complementary Unbound `r5.10.1` 精确配对；`config/euphoria_patcher/settings.toml` 按 1.11.8 schema 迁移并设置 `doUpdateChecking = "none"`；Tier-3 初始化与资源重载通过。 | [euphoriapatcher.pw.toml](../../mods/client/euphoriapatcher.pw.toml) · [complementary-unbound.pw.toml](../../shaderpacks/complementary-unbound.pw.toml) |
| `extendedae_plus` | 已纳入 | Wave 2A 接入 `extendedae_plus-1.6.4.2.jar`（CF `1337639` / file `9677920`）；按 1.21.1 JAR 核对后迁入 `config/extendedae_plus-{client,server}.toml`、`kubejs/server_scripts/mods/extendedae_plus/recipes.js`（丢弃旧 `entity_speed_*` 无效 ID）与 `kubejs/startup_scripts/creative_tab.js` 创造标签页移除；因 JEI 19.57.0.444 低于其可选范围 `[19.64.0.455,)`，在 `config/fml.toml` 用 `dependencyOverrides.extendedae_plus = ["-jei"]` 软化约束以避免 Drippy 早窗类加载失败。Tier-2/3 通过。 | [extendedae-plus.pw.toml](../../mods/common/extendedae-plus.pw.toml) |
| `farmersrespite` | 已纳入（Wave 3） | 接入非官方移植 `FarmersRespite-1.21.1-3.0.1.jar`（CF `1475195` / file `8711341`），迁移脚本、配方 schema、语言、配置、交易与任务占位；茶饮、煮茶/倾倒、交易及 Lime Pie 食物覆盖按 3.0.1 实际 ID 核对。 | [非官方移植](https://www.curseforge.com/minecraft/mc-mods/farmers-respite-unofficial-port/files/8711341) |
| `frycooks_delight` | 已纳入（Batch 3） | 通过非官方 GitHub fork [`Junnaturefox/FrycooksDelight`](https://github.com/Junnaturefox/FrycooksDelight) 接入 1.21.1 构建 `v1.21.1-1.1.0`（`frycooks_delight-1.21.1-1.1.0.jar`，`mode = "url"`，LGPL-3.0）；默认 `frycooks_delight:frying` 配方类型已禁用以避免与 `create_deepfried` 重复，并恢复压榨、脱粒、搅拌、灌装/倒空、`bakeries:focaccia_dough`、油料与 `plain_donut` 统一等配方。 | [frycooks-delight.pw.toml](../../mods/common/frycooks-delight.pw.toml) |
| `harium` | 已替代（Lithium） | 旧清单建议改用 Lithium；Wave 2A 已采用 `lithium-neoforge-0.15.4+mc1.21.1.jar`，Tier-2/3 通过。 | [lithium.pw.toml](../../mods/common/lithium.pw.toml) |
| `iceandfire` | 已纳入 | 已选 Community Edition；配方、采血及星球群系投放已迁入 `kubejs/data/iceandfire/`（含 `tags/worldgen/biome` 与 `neoforge/biome_modifier`：火/冰/电龙、三色百合、龙骨、独眼巨人洞、蛇发女妖神庙、九头蛇洞、翼蛇、鸡蛇、死亡蠕虫、怪鸟、禁游荡独眼巨人，及海蛇/塞壬岛/陵墓 + IDAS `dread_citadel_biomes`/`sirens_cove_biomes`/`labyrinth_biomes`；其中 `idas:labyrinth` 经结构覆写迁至月球 `#northstar:moon_biomes`）；维度与 spawn type 否决在 Core `IceAndFireDimensionSpawnGuard`。注：`IceAndFireCE-2.0-beta.16` 尚无恐蚁（Myrmex）内容，两份蚁群配置暂挂起。 | [IceAndFireCE-2.0-beta.16-1.21.1-neoforge.jar](../../mods/common/iceandfire-ce.pw.toml) |
| `icterine` | 已纳入 | 旧方案指向 Cerulean，目标包已纳入 Cerulean。 | [cerulean-neoforge-1.0.0-1.21.1.jar](../../mods/common/cerulean.pw.toml) |
| `lambdynamiclights` | 已纳入 | Wave 2A 接入客户端 `lambdynamiclights-4.8.12-1.21.1.jar`（CF `393442` / file `10123501`）；内置 / 嵌套 `lambdynlights_api`、`lambdynlights_runtime`、`pride`、`spruceui`、`yumi_mc_core`。Tier-3 与 Sodium 0.8.13 + Iris 1.8.14-beta.1 + Radiant Gear 5.0.0 共同初始化通过。 | [lambdynamiclights.pw.toml](../../mods/client/lambdynamiclights.pw.toml) |
| `lithium` | 已纳入 | Wave 2A 接入 `lithium-neoforge-0.15.4+mc1.21.1.jar`（CF `360438` / file `8330365`），替代 harium；`config/lithium.properties` 关闭 `mixin.ai`/`mixin.entity`。Tier-2 与 C2ME/ServerCore/ByePregen 共存（ByePregen 兼容规则生效），Tier-3 通过。 | [lithium.pw.toml](../../mods/common/lithium.pw.toml) |
| `mutil` | 已纳入 | 使用社区版本，作为 Tetra 的配套依赖维护。 | [mutil-1.21.1-6.3.1.jar](../../mods/common/mutil.pw.toml) |
| `neruina` | 已纳入 | Wave 2A 接入 `neruina-3.3.5+1.21.1-neoforge.jar`（CF `851046` / file `9220575`），依赖 Configurable 3.5.3；1.21.1 Configurable 实际读取 `config/neruina.json5`，已迁移并仅维护该文件，5 个 `handle_ticking_*` 均设为 `false`；Tier-2/3 配置加载通过。 | [neruina.pw.toml](../../mods/common/neruina.pw.toml) |
| `oneenoughvalue` | 已纳入 | Wave 2B 接入 `OneEnoughValue-1.21.1-neoforge-1.1.1.jar`（CF `1413802` / file `9609589`，SHA-1 `7de5ee0d17208a553104f83f1c786899ba07c561`）。按 1.1.1 字节码迁移：`config/oneenoughvalue-client.toml`（`addValueTooltip = true`）、`kubejs/startup_scripts/custom/value_data.js`（旧命名空间重映射，`vintagedelight:oats`→`raw_oats`、`ossobusco_block`→`ossobuco_block`，保留 `farmersrespite`/`cosmopolitan` 待 Wave 3，缺失项由 `base_value.js` 运行期 `itemExists` 忽略）、`kubejs/startup_scripts/utils/money.js`（直接 `Java.loadClass` Lightman’s Currency 2.3 / OEV / Quality Food 2.3.6 / Core 桥接，`FoodProperties.saturation` 换算与 `Component` 字体 API 适配）及 `kubejs/server_scripts/mods/oneenoughvalue/{base_value,recipe_handler}.js`（1.1.1 移除 KubeJS `addRecipeHandler`，改用 NeoForge 总线 `OEVRegisterRecipeHandlersEvent` + `NativeEvents`，`safeExtractItem` 支持 Create `ProcessingOutput`、农夫乐事 `ChanceResult` 与普通 `ItemStack`，并兼容 Create 6.0.10 `SequencedAssemblyRecipe.resultPool` / `DeployerApplicationRecipe.shouldKeepHeldItem`）。Tier-2 隔离无头服（266 服务端 JAR、`--fresh-world --reload`、live probe 150/150 recipe types）与 Tier-3 离线客户端冒烟（329 JAR、7/7 PASS）通过；后续 Core `2.0.0.11` 的 `MbdRecipeValues`/`MbdFoodEconomy`/`MbdEconomyTooltip` + `values.json` 与 OEV 双估值口径已随 Core `2.0.0.12+1.21.1` PR #234 按方案 A 收敛（废弃 Core 内置估值、`MbdSellBin` 与提示直读 OEV），待实机验收。 | [oneenoughvalue.pw.toml](../../mods/common/oneenoughvalue.pw.toml) |
| `polyeng` | 已纳入 | 已随 Polymorphic Energistics 引入，实际 mod ID 为 polyeng。 | [polyeng-0.4.1.jar](../../mods/common/polymorphic-energistics.pw.toml) |
| `radiantgear` | 已纳入 | Wave 2A 采用 Radiant Gear: Reforged 5.0.0（CF `1817124` / file `9703392`，`radiantgear-5.0.0-1.21.1.jar`），在 Curios 9.5.1 + LambDynamicLights 4.8.12 环境启用 Curios 动态光源桥接；NeoForged 候选未选用。Tier-2/3 通过。 | [radiantgear.pw.toml](../../mods/common/radiantgear.pw.toml) |
| `silentsdelight` | 已纳入 | 使用社区移植，直链制品随包维护。 | [silentsdelight-1.21.1-1.0.1.jar](../../mods/common/silents-delight.pw.toml) |
| `solapplepie` | 已纳入 | 由 Lime Pie 承接，服务端专项已验；GUI、饭盒、真实进食与旧存档待验。 | [sollimepie-neoforge-1.21.1-3.1.0.jar](../../mods/common/spice-of-life-lime-pie-edition.pw.toml) |
| `solcarrot` | 已纳入 | 已采用官方 NeoForge 版并迁移配置；客户端饮食体验另行验收。 | [solcarrot-1.21.1-1.16.6.jar](../../mods/common/solcarrot.pw.toml) |
| `tacz` | 已纳入 | 使用 1.21.1 移植；补弹与图标已有验收，Create Armorer 枪械/配件/子弹配方已迁入（`create_armorer.js`）；Batch 3 默认现代枪采用 `config/tacz-pre.toml` `DefaultPackDebug = true` + 精简基础版 `tacz/tacz_default_gun.zip`（保留 `12g` 及 Armorer 引用的基础资源），旧存档仍需验证。 | [tacz-neoforge-1.21.1-1.1.8-hotfix-r6.jar](../../mods/common/tacz-1-21-1.pw.toml) |
| `tetra` | 已纳入 | 采用社区移植本体；Art of Forging、Tetra Compat、Tetratic Combat Expanded 附属已接入，`Batch A/B/C 32 份 + M3 57 份（PR #377）+ Batch D3 42 份（PR #378）+ Batch D 34 份新增（20 份词条/改良 + 14 份模块覆写），另合并既有 `sword/heavy_blade.json`（总数 165 = 131 + 34 新增），共 165 份 Tetra JSON` 与 4 份 Tetratic 配置已迁入；`vvaddon`/`tetracelium` 能量与词条已随 Core PR #233 + 包侧 PR #378 完成，35 份 Tetra 数据包 JSON 已归包侧 `kubejs/data/tetra/` 维护。 | [tetra-1.21.1-6.13.0.jar](../../mods/common/tetra.pw.toml) |
| `tetracompat` | 已纳入 | 采用固定 MIT 镜像发布 `deps-tetra-addons-2026-12-26`（`tetracompat-1.21-1.21.1-1.0.0.jar`），对应 CatMiMi 上游 PR #1/#2 与 fork 分支 `compat/bettercombat-2.4`。 | [tetracompat-1.21-1.21.1-1.0.0.jar](../../mods/common/tetracompat.pw.toml) |
| `tetratic_combat_expanded` | 已纳入 | 采用固定 MIT 镜像发布 `deps-tetra-addons-2026-12-26`（`tetratic_combat_expanded-1.21-1.21.1-2.8.3.jar`），对应 CatMiMi 上游 PR #1/#2 与 fork 分支 `compat/bettercombat-2.4`；Better Combat 2.4 依赖已随包。 | [tetratic_combat_expanded-1.21-1.21.1-2.8.3.jar](../../mods/common/tetratic-combat-expanded.pw.toml) |
| `vintagedelight` | 已纳入 | 采用社区移植；沿用包内描述符的来源。 | [vintagedelight-1.21.1-0.1.6.jar](../../mods/common/vintage-delight.pw.toml) |
| `youkaishomecoming` | 已纳入 | 采用非官方移植；主线已补餐台寿司与茶咖配方。 | [youkaishomecoming-4.2.1.jar](../../mods/common/youkais-homecoming-unofficial-port.pw.toml) |
| `youkaishomecoming_curios` | 本体功能随移植版提供（待验） | 旧记录称 Curios 功能由妖怪归宅移植版承接；不单装旧附属，饰品行为待客户端验收。 | [youkaishomecoming-4.2.1.jar](../../mods/common/youkais-homecoming-unofficial-port.pw.toml) |

玩法验收与跨模组事项见[当前迁移状态](status.md)。更新本表时同时核对项目身份、目标文件的加载器及游戏版本、包内描述符和已作出的取舍。
