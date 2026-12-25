# 当前迁移状态

整合包源码核对至 2026-11-25 主线 `05e5d52`。查某个旧模组是否接入、缺什么或选了哪种替代，见[逐模组迁移与缺失清单](mods.md)。以下记录玩法的实现范围与验收进度。

## 本轮主线已接入

| 内容 | 已进入主线 | 后续边界 |
| --- | --- | --- |
| Bakeries | `0a7ec94` 补面胚台、酵母发酵、顺序组装、盐矿掉落和纸杯资源，目标包仍用 1.0.4。[配方](../../kubejs/server_scripts/mods/bakeries/recipes.js) | 曾因缺少注册项挂起的浆果面团、司康面团、南瓜派面团、云腿月饼和蛋糕卷分支，恢复前逐个核对对应物品。 |
| Youkai’s Homecoming | `05e5d52` 补餐台寿司、茶叶标签、红丝绒组装、醋发酵和茶咖灌装。[餐台](../../kubejs/server_scripts/mods/youkaishomecoming/sushi.js) · [茶咖配方](../../kubejs/server_scripts/mods/youkaishomecoming/recipes.js) | 餐台 Java 映射、Farmer’s Respite 煮茶及未注册的咖啡流体独立跟进。 |
| 客户端默认配置 | `6eee56f` 关闭 Terralith 开场提示和 Improved Mobs 难度显示。 | 查当前配置时以主线文件为准。 |
| Tetra 附属（Art of Forging / Tetra Compat / Tetratic Combat Expanded） | 接入固定 MIT 镜像发布 `deps-tetra-addons-2026-12-26`（`art_of_forging-1.21.1-1.8.4.jar`、`tetracompat-1.21-1.21.1-1.0.0.jar`、`tetratic_combat_expanded-1.21-1.21.1-2.8.3.jar`），对应 CatMiMi 上游 PR #1/#2 与 fork 分支 `compat/bettercombat-2.4`；恢复旧 CDR AoF 配方、卷轴、任务、掉落、五份 Tetra 数据文件（4 份修改 + 新增 `kubejs/data/tetra/materials/metal/forged_steel_ingot.json`）、提示、创造标签页和中文语言，并将锻造钢锭统一到 `art_of_forging:forged_steel_ingot`（旧 `createdelightcore:forged_steel_ingot` 保留 1:1 兼容转换并从配方查看器隐藏）；核对 `tetracompat` 的五份材料叠加（`tetracompat:{crystal_,}magnetizable`）后确认 CDPR 覆盖未设 `replace: true` 且不写 `effects`，Tetra `MaterialStore` 合并时仍保留这些效果，无需重复写入。[配方](../../kubejs/server_scripts/mods/art_of_forging/recipes.js) · [描述符](../../mods/common/art-of-forging.pw.toml) | 客户端提示布局、任务显示与隔离服务端实际加载验收。 |

## 待实现、取舍和验收

| 事项 | 下一步 |
| --- | --- |
| Core 流体行为 | `Core #222`（三种 slime 反弹与核废液辐射/物品腐蚀）、`Core #223`（Northstar 月壤陨石坑防塌陷 Mixin，`CDPR #71`）及 `Core #225`（Collectors Reap `FruitBushBlockMixin` 孤立上半果丛右键防护，`CDPR #30`）已合入 `Create Delight Core` 并随 **`v2.0.0.9+1.21.1`** 正式发布，整合包描述符已更新至 `2.0.0.9+1.21.1`；待在真实客户端验收反弹、核废液、月球陨石坑生成及孤立果丛交互。 |
| 生命质品质收割 | 控制器与注入器已有实现，继续核对 Quality Food 桥接版本、物品注册、校准器、物品标签和配方，再测试真实收割与注入。另 [Core #139](https://github.com/Jasons-impart/Create-Delight-Core/issues/139) 已核实为 `1.20.1`-only（当前 1.21.1 包内 `quality_food-1.21.1-2.3.6-cdpr.2.jar` 不受 2.4.3 沃土保底循环影响），平迁阶段保持 Quality Food 版本与配置不变。 |
| Vinery | 自有发酵桶仍需在 Core 实现方块、库存、配方处理和自动化。现有葡萄采收与装瓶配方是独立功能。 |
| Tetracelium、vvaddon | 拟在 Core 复刻行为。五个物品、词条、幻影箭、FE 与能量条、charge/forestall/life_drain 及刀树解锁仍需设计和实现。材料获取、命名空间待定。火龙钢自动附魔另需自定义 crafting outcome。 |
| 冰火与土卫二星球生态 | 悚怖自然生成限 `northstar:mars`，塞壬/海蛇限 `createdelightcore:enceladus_dimension`。刷怪蛋和召唤放行；永寒门（`createdelightcore:the_gate_of_eternal_cold`）的 Gate Pearl 只能在 `northstar:mars` 使用，火星上的 Gateway 波次正常运行，其它 Gateway 不受影响。群系投放在 `kubejs/data/iceandfire/`（海蛇/塞壬岛 → `alexscavesup:abyssal_chasm`；陵墓/巫妖与 IDAS `dread_citadel_biomes` → 火星群系 + `primordial_caves`；`sirens_cove_biomes` → `abyssal_chasm`；火龙/火百合/火龙骨 → 火星+水星+`primordial_caves`/`magnetic_caves`；冰龙洞/巢 → 火星高地/山峰+`primordial_caves`，冰龙骨/霜百合经 `neoforge/biome_modifier` 单拆 `martian_peaks`/`highlands`/`dunes`；电龙/电百合/电龙骨 → 金星+`toxic_caves`；九头蛇 → 金星平原+`toxic_caves`；翼蛇/死亡蠕虫 → 金星；怪鸟 → 水星；独眼巨人洞/蛇发女妖（含 IDAS 替代迷宫 `idas:labyrinth` 经 `labyrinth_biomes`）→ 月球 `#northstar:moon_biomes`；鸡蛇 → 月球 `northstar:lunar_hills`；游荡独眼巨人清空禁用）。`IceAndFireCE-2.0-beta.16` 尚无 Myrmex。维度与 spawn type 否决在 Core `IceAndFireDimensionSpawnGuard`；火星/土卫二/金星结构生成期走 Core `AlexsCavesDimensionOverrides` 群系覆写。 |
| 交易与材料 | 已恢复 4 条钨 LC 交易（`createmetallurgy:*_tungsten*`）与 1 条西瓜汁流体交易（`ratatouille:melon_juice_fluid`）。仍缺 17 条缺失模组/未注册 LC 交易（5 种子、12 流体）以及 2 条 Core 村民回收（canola、cream）。已有等效物的茄子、葱、白菜、茶种子等已替换。继续跟进艾草、灰棉籽、CEI ink 和罐头满饱食时的放置冲突。 |
| 食物多样性 | Sol Carrot 用官方版；旧 Sol Apple Pie 由 Lime Pie 接替。13 项缺依赖食品覆盖仍挂起，需验收 GUI、真实进食、饭盒、联网和旧存档。 |
| 客户端与可选联动 | 跟进交易地图与提示、JEI、视觉渲染、缺加载器的 CIT 钱币、TACZ 默认枪械获取。Ponder、Tetracelium 缺依赖分支继续挂起；Tetratic 已随 Tetra 附属接入。 |
| 社区移植上游 PR（VD / CR / Silent’s Delight） | 维护者 `@duckgun13476`（Pink_Cats）已同意后续将三个包内 1.21.1 移植源码上传 GitHub，届时直接提交上游 PR：① **Vintage Delight**（`vintagedelight-1.21.1-0.1.6.jar`，现已匹配 `duckgun13476/VintageDelight-master` `1.21.1-neoforge` @ `0148c215`）：复数 `data/` 目录改单数 1.21.1、Forge JSON 迁移 NeoForge 1.21.1（`ItemStack.STRICT_CODEC`、`neoforge:add_table`、`StatePropertiesPredicate` 字符串化、`farmersdelight:item_ability` + `sound_id`、`farmersdelight:rotten_tomato`、`vintagedelight:jam_jars`），并修复 `FermentingRecipe.getType()` 返回未注册 `Type.INSTANCE`（当前临时由 `Core #227` 空类型兜底）；② **Collector’s Reap**（`collectorsreap-1.21.1-1.5.5.jar`，待推 1.21.1 分支）：复数 `recipes/`、`advancements/`、4 个 `loot_tables/blocks/`、4 个 `tags/items/` 改单数及 NeoForge 1.21.1 schema（`neoforge:conditions`、`farmersdelight:item_ability`、`c:*` 标签），并将 `EnabledCondition`（`collectorsreap:enabled`）注册至 `NeoForgeRegistries.CONDITION_CODECS`；③ **Silent’s Delight**（`silentsdelight-1.21.1-1.0.1.jar`，待上传仓库）：将 `data/forge/loot_modifiers/global_loot_modifiers.json` 迁至 `data/neoforge/loot_modifiers/` 并对齐实际存在的 `warden_*` 修改器（移除缺失的 `cut_elder_guardian`/`cut_tentacles_squid`/`guardian_drop` 引用），并修正复数 `diet/tags/items/`。三个上游 PR 合入且 `.pw.toml` 更新至修复版 JAR 后，可移除 `PR #347` 引入的临时 `kubejs/data/` 覆盖层。 |

## 模组替代与范围决定

- Farmer’s Respite、Cosmopolitan 已有 1.21.1 NeoForge 移植候选。仍需测试茶饮、奶油和旧交易的 ID。Create Metallurgy 已接入，新版[钨材料配方](../../kubejs/server_scripts/mods/createmetallurgy/recipes.js)使用 `tungsten` 系列 ID；9 月挂起的是四条旧 `wolframite` 商品交易（现已按 tungsten 系列 ID 恢复）。
- Alex 系列目前的 `alexsmobsup`、`alexscavesup`、`citadelup` 命名空间影响 Core 和配方。对候选新版要同时验证 ID、依赖和客户端表现。Youkai 非官方移植中的 Curios 功能需按实际交互确认。
- Dreadsteel 保留同 ID 占位；完整装备属性、技能和染色已退出范围。Ad Astra 和旧 CobbleForDays 五条造石机交易已退出；Art of Forging 与 Tetra 附属已改为接入固定 MIT 镜像发布。kinetic_pixel 整体放弃，灰棉籽单独处理。vintage_kubejs、sqlite_jdbc 和旧任务专用依赖无需补齐。
- 核对 Core 的具体实现及构建记录时，查 `${CDPR_CORE_REPO}/docs/status.md`。已有旧源清理和批次验收见[迁移归档](../archive/migration-2026-09-to-10.md)。
