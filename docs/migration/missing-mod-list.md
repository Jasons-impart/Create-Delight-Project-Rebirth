# CDR → CDPR 模组对账与待补清单

> 2026-12-04・口径：CDR 
>
> `mods/*.pw.toml`
>
>  全量 398 个 × CDPR 实例 jar 内 
>
> `[[mods]] modId`
>
>  × Vv 实例 jar

> 2026-12-08 复核：第二章 47 个候选在 `mods/` 里都没有 `.pw.toml`，状态未变。本轮新增挂载的 25 个描述符不含这张表的任何一项（Tetra 生态与 `mutil` 等走另一份清单，见[缺失模组清单](missing-dependencies.md)第五章）。

## 一、总账



| 项                     | 数量      |
| --------------------- | ------- |
| CDR 模组总数              | **398** |
| 已在 CDPR 实例（含改名移植版）    | **299** |
| 已从 Vv 自动补齐（本轮新装 35 个） | **36**  |
| 待你手动放入                | **47**  |
| 1.20.1 专属 / 运行包不需要    | **16**  |
| 合计                    | 398     |

> 说明：从 Vv 复制时有 1 个因目标已存在跳过，因此表里列 35 条。

## 二、待你手动放入（按 CDR 引用量排序）

放到：`D:\CDPR移植\Create-Delight-Project-Rebirth\mods\`



| #  | CDR 里的名字                                                                              | modId                                     | 原 jar（1.20.1）                                       | 端   | 引用  | 说明                                          |
| -- | ------------------------------------------------------------------------------------- | ----------------------------------------- | --------------------------------------------------- | --- | --- | ------------------------------------------- |
| 1  |                                                                                       | `festival_delicacies`                     | `festival_delicacies-2.0.0-beta+forge.1.20.1.jar`   | 两端  | 220 | 节日食物链，35 个文件引用，食物 / 作物 / 烹饪全套               |
| 2  | Oceanic Delight                                                                       | `oceanic_delight`                         | `oceanic_delight-1.0.3-forge-1.20.1.jar`            | 两端  | 74  | 海洋乐事：海产食物链，32 个文件                           |
| 3  | Create Firearms Patch (kinetic pixel)                                                 | `kinetic_pixel`                           | `kinetic_pixel-1.0.3-forge-1.20.1.jar`              | 两端  | 65  | Create 枪械补丁 / 动态像素装饰                        |
| 4  | Dreadsteel                                                                            | `dreadsteel`                              | `dreadsteel-1.20.1-1.2.0.jar`                       | 两端  | 62  | 恐惧钢：材料与护甲体系，44 个文件                          |
| 5  | Frycook's Delight                                                                     | `frycooks_delight`                        | `frycooks_delight-1.20.1-1.0.1.jar`                 | 两端  | 31  | 油炸乐事：油炸食物链                                  |
| 6  | IAF dragon fix                                                                        | `iafdragonfix`                            | `iafdragonfix-2.0.0.jar`                            | 两端  | 8   | ICE and Fire 巨龙修复                           |
| 7  | The Endergetic Expansion                                                              | `endergetic`                              | `endergetic-1.20.1-5.0.1.jar`                       | 两端  | 5   | 末地扩展：末地生物与地形                                |
| 8  | Advancements Tracker and  Overview                                                    | `advancements_tracker`                    | `advancements_tracker_1.20.1-6.1.0.jar`             | 两端  | 0   | 进度追踪界面                                      |
| 9  | alex's caves addon                                                                    | `alex_cave_addon`                         | `alex_cave_addon-5.1.0-1.20.1.jar`                  | 两端  | 0   | Alex's Caves 附加内容                           |
| 10 | Better Combat Particle                                                                | `bc-particle`                             | `bc_particle-0.0.6-forge-1.20.1.jar`                | 两端  | 0   | Better Combat 粒子特效                          |
| 11 | Biome Replacer                                                                        | `biomereplacer`                           | `biomereplacer-2.2-hippo-forge.jar`                 | 两端  | 0   | 生物群系替换工具                                    |
| 12 | Ice and Fire: Black Knight Expansion                                                  | `black-knight-armor-and-food`             | `blackknightarmor-1.0.9.jar`                        | 两端  | 0   | 黑骑士护甲 + 食物（ICE and Fire 联动）                 |
| 13 | Botarium                                                                              | `botarium`                                | `botarium-forge-1.20.1-2.3.4.jar`                   | 两端  | 0   | Botarium 前置库                                |
| 14 | Cave Delight                                                                          | `Cave-Delight`                            | `Cave-Delight-1.20.1-2.0.1.jar`                     | 两端  | 0   | 洞穴乐事（已有 cavesdelight 1.3.1）                 |
| 15 | Central Vintage                                                                       | `centralvintage`                          | `centralvintage-1.2.1.jar`                          | 两端  | 0   | Create Central Vintage 装饰                   |
| 16 | | CobbleForDays |
| ------------- |                                                   | `CobbleForDays`                           | `CobbleForDays-1.8.0.jar`                           | 两端  | 0   | 刷石机强化                                       |
| 17 | Curious Lanterns                                                                      | `curiouslanterns`                         | `curiouslanterns-1.20.1-1.3.7.jar`                  | 两端  | 0   | Curios 灯笼饰品                                 |
| 18 | Damage Trace                                                                          | `damage-trace`                            | `damage_trace-1.20.1-0.1.0.jar`                     | 两端  | 0   | 伤害追踪调试                                      |
| 19 | Fallen Lib                                                                            | `fallen-lib`                              | `fallen_lib-1.4.6.jar`                              | 两端  | 0   | Fallen Lib 前置库                              |
| 20 | FTB Quest Localizer                                                                   | `ftbquestlocalizer`                       | `ftbquestlocalizer-1.20.1-forge-3.2.3.jar`          | 两端  | 0   | FTB 任务本地化                                   |
| 21 | Future Villager Trades Visible                                                        | `futurevillagertradesvisible`             | `futurevillagertradesvisible-0.1.6+forge1.20.1.jar` | 两端  | 0   | 村民交易预览                                      |
| 22 | Harium (Update 2.0)                                                                   | `Harium`                                  | `Harium-mc1.20.1-2.0-pactched-v5.jar`               | 两端  | 0   |                                             |
| 23 | Item Filters                                                                          | `item-filters`                            | `item-filters-forge-2001.1.0-build.59.jar`          | 两端  | 0   | FTB 物品过滤器                                   |
| 24 | JEI Tetra                                                                             | `JEI Tetra`                               | `JEI Tetra-6.9.0-1.2.2.1.jar`                       | 两端  | 0   | Tetra 的 JEI 集成                              |
| 25 | Just Enough Threads \[JEI Startup Optimize]                                           | `jei-optimize`                            | `jei_optimize-forge-0.5.0+1.20.1.jar`               | 两端  | 0   | JEI 启动优化                                    |
| 26 | Just Enough Lightman's Trades \[Unofficial]                                           | `just-enough-lightmans-trades-unofficial` | `just_enough_lightmans_trades-1.20.1-1.0.2.jar`     | 客户端 | 0   | Lightman 交易 JEI                             |
| 27 | Just Enough Couriers                                                                  | `just_enough_couriers`                    | `just_enough_couriers-1.0.1.jar`                    | 两端  | 0   | 快递员 JEI 集成                                  |
| 28 | L\_Ender 's Cataclysm                                                                 | `L_Enders_Cataclysm`                      | `L_Enders_Cataclysm-3.16.jar`                       | 两端  | 0   | L\_Ender's Cataclysm 灾厄：结构 / 怪物 / 装备，28 个文件 |
| 29 | \[Let's Do] NetherVinery (unsupported)                                                | `letsdo-nethervinery`                     | `letsdo-nethervinery-forge-1.2.19.jar`              | 两端  | 0   |                                             |
| 30 | MoesTweaks                                                                            | `moestweaks`                              | `moestweaks-forge-1.20.1-1.1.2.jar`                 | 两端  | 0   | 杂项调整                                        |
| 31 | Neruina - Ticking Entity Fixer                                                        | `neruina`                                 | `neruina-3.3.3+1.20.1-forge.jar`                    | 两端  | 0   |                                             |
| 32 | PowerfulJS                                                                            | `powerfuljs`                              | `powerfuljs-1.6.1.jar`                              | 两端  | 0   | PowerfulJS 脚本增强                             |
| 33 | Quantified API                                                                        | `quantified-api`                          | `quantified api-omni-2.2.3.jar`                     | 两端  | 0   | Quantified API 前置                           |
| 34 | Quests Additions (Forge)                                                              | `questsadditions`                         | `questsadditions-1.4.7.jar`                         | 两端  | 0   | FTB 任务扩展                                    |
| 35 | Radiant Gear (Fabric/Forge/Quilt)                                                     | `radiantgear`                             | `radiantgear-forge-2.2.0+1.20.1.jar`                | 两端  | 0   | 发光装备                                        |
| 36 | SaveMyRecipeBook                                                                      | `savemyrecipebook`                        | `smrb-1.0.0.jar`                                    | 两端  | 0   | 配方书保存                                       |
| 37 | ServerWarashi                                                                         | `serverwarashi`                           | `serverwarashi-1.20.1-2.0.4.1-all.jar`              | 两端  | 0   | 服务端优化                                       |
| 38 | Save My Shaky Network                                                                 | `smsn`                                    | `smsn-forge-1.4.3-1.20.1.jar`                       | 两端  | 0   | 网络抖动保护                                      |
| 39 | Spice of Life: Apple Pie Edition                                                      | `solapplepie`                             | `solapplepie-1.20.1-2.3.0.jar`                      | 两端  | 0   | 生活调味料：苹果派版                                  |
| 40 | Create Solar Dimension Efficiency                                                     | `solardimensionaddon`                     | `solardimensionaddon-1.2.0.jar`                     | 两端  | 0   | Create 太阳能维度效率                              |
| 41 | SQLite JDBC (Fabric/Forge)                                                            | `sqlite-jdbc`                             | `sqlite-jdbc-3.36.0.3+20211227-all.jar`             | 两端  | 0   |                                             |
| 42 | Create: Steam 'n' Rails                                                               | `Steam_Rails`                             | `Steam_Rails-1.7.2+forge-mc1.20.1.jar`              | 两端  | 0   | Create: Steam 'n' Rails 铁路扩展                |
| 43 | TaCZ JS                                                                               | `tacz-js`                                 | `taczjs-forge-1.4.2+mc1.20.1.jar`                   | 两端  | 0   | TaCZ 的 KubeJS 集成                            |
| 44 | \[TaCZ:Accel] Timeless and Classics Zero Guns: Accelerated\[Performance Optimisation] | `tacza`                                   | `taczaccel-1.2.0.jar`                               | 两端  | 0   | TaCZ 加速补丁                                   |
| 45 | TaCZ addon                                                                            | `taczaddon`                               | `taczaddon.jar`                                     | 两端  | 0   | TaCZ 附属                                     |
| 46 | Vanillin                                                                              | `vanillin`                                | `vanillin-forge-1.20.1-1.1.3.jar`                   | 客户端 | 0   | Vanillin 附魔 / 配方扩展                          |
| 47 | Vintage KubeJS                                                                        | `vintage_kubejs`                          | `vintage_kubejs-1.20.1-1.0.0rc-2.jar`               | 两端  | 0   | Vintage KubeJS 集成                           |

## 三、已从 Vv 自动补齐（35 个，无需操作）



| modId                  | 文件                                                |
| ---------------------- | ------------------------------------------------- |
| `acceleratedrendering` | `acceleratedrendering-1.0.16-1.21.1-alpha.jar`    |
| `apokinetics`          | `apokinetics-1.0.12.jar`                          |
| `Apotheosis`           | `[神化] Apotheosis-1.21.1-8.9.0.jar`                |
| `bits_n_bobs`          | `bits_n_bobs-2.3.5.jar`                           |
| `cmpackagecouriers`    | `cmpackagecouriers-neoforge-2.3.1.jar`            |
| `cmparallelpipes`      | `cmparallelpipes-neoforge-2.0.2.jar`              |
| `dragonlib`            | `dragonlib-3.0.29+mc1.21.1-neoforge.jar`          |
| `fallen-gems-affixes`  | `fallen_gems_affixes-1.21.1-1.0.0.jar`            |
| `farmers-spell`        | `farmers-spell-n-spellbook-1.0.7.1-1.21.1.jar`    |
| `farmersrespite`       | `farmersrespite-1.21.1-3.0.1.jar`                 |
| `fast-recipe-search`   | `fastrecipesearch-1.21.1-26.8.4-neoforge.jar`     |
| `fluidlogistics`       | `fluidlogistics-1.3.2-mc1.21.1.jar`               |
| `immediatelyfast`      | `ImmediatelyFast-NeoForge-1.6.15+1.21.1.jar`      |
| `integrated-cataclysm` | `integrated_cataclysm-1.0.6+1.21.1-neoforge.jar`  |
| `irons-lib`            | `irons_lib-1.21.1-2.4.0.jar`                      |
| `irons-spellbooks`     | `irons_spellbooks-1.21.1-3.16.3.jar`              |
| `ixeris`               | `Ixeris-4.6.11-1.21.1-neoforge.jar`               |
| `jei-plus-plus`        | `jei_plus_plus-1.1.0-1.21.1.jar`                  |
| `Kiwi`                 | `Kiwi-1.21.1-NeoForge-15.8.7.jar`                 |
| `lionfishapi`          | `lionfishapi-3.1.jar`                             |
| `MEED`                 | `meed-1.21.1-8.1.0.jar`                           |
| `midnightlib`          | `midnightlib-neoforge-1.10.0+1.21.1.jar`          |
| `ModernUI`             | `ModernUI-NeoForge-1.21.1-3.13.0.1-universal.jar` |
| `MoreRequirement`      | `morerequirement-1.21-1.21.1-1.2.2.jar`           |
| `nebulusbetterportals` | `nebulusbetterportals-1.0.8-neoforge-1.21.1.jar`  |
| `OELib`                | `OELib-neoforge-1.21.1-0.2.3.jar`                 |
| `OneEnoughItem`        | `oneenoughitem-neoforge-1.21.1-1.0.8.jar`         |
| `OneEnoughValue`       | `OneEnoughValue-1.21.1-neoforge-1.1.1.jar`        |
| `seasonals`            | `seasonals-6.0.0.jar`                             |
| `shadowizardlib`       | `shadowizardlib-1.3.3.jar`                        |
| `sparse-structures`    | `sparsestructures-neoforge-1.21.1-3.0.jar`        |
| `terraingraph`         | `terraingraph-1.21.1-neoforge-0.1.3.jar`          |
| `traveloptics`         | `traveloptics-1.21.1-7.2.0.jar`                   |
| `vvaddon`              | `vvaddon-1.21-3.0.1.jar`                          |
| `zfastnoise`           | `zfastnoise-1.0.13+1.21.1+neoforge.jar`           |
| `zstdnet`              | `zstdnet-1.21.1-neoforge-1.5.0.jar`               |

## 四、判定为不需要（1.20.1 专属或被 1.21.1 生态替代）



| modId                          | 原因                                 |
| ------------------------------ | ---------------------------------- |
| `BeeFix`                       | 1.21.1 原版已修                        |
| `collections-of-optimizations` | 1.20.1 专用优化集合，1.21.1 不适用           |
| `colorwheel`                   | Sodium 时代着色器方案变更，已有替代              |
| `colorwheel_patcher`           | 同上                                 |
| `crash-assistant`              | 1.20.1 专用崩溃辅助                      |
| `CullLessLeaves-Reforged`      | 1.21.1 由 Sodium/Embeddium 内建剔除     |
| `customskinloader-bootstrap`   | 此前已确认禁用（1.21.1 会崩客户端）              |
| `embeddium`                    | 1.21.1 由 Sodium/NeoForge 渲染替代      |
| `EuphoriaPatcher`              | 着色器补丁，随 Iris 版本变更                  |
| `fancy-entity-renderer`        | 1.20.1 渲染增强，1.21.1 未跟进             |
| `IAS`                          | In-Game Account Switcher，1.20.1 专用 |
| `Icterine`                     | 1.20.1 专用渲染兼容                      |
| `lucent`                       | 1.20.1 光影前置                        |
| `moddev-mcp`                   | 开发期 MCP 调试模组，运行包不需要                |
| `oculus`                       | 1.21.1 由 Iris 替代                   |
| `zRemove_SDL_Intro`            | 启动画面移除，1.21.1 已有替代                 |

## 五、放完后我会做的验证



1. 启动到进档，统计 5 项指标：`level fail / registry fail / parse-warn / loot / ERROR`

2. 检查新增模组的依赖缺失（NeoForge 会在日志里报 `Missing or unsupported mandatory dependencies`）

3. 继续脚本层移植（client\_scripts 已完成 41 个，server\_scripts 与 startup\_scripts 剩余部分）