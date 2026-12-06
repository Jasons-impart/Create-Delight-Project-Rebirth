# CDR main 增量移植评估

核对日期 **2026-12-03**。源仓库 Create-Delight-Remake（1.20.1 / Forge），目标仓库本仓库（1.21.1 / NeoForge）。本页只回答一件事：**从 0488 之后 CDR 又做了什么，哪些能搬、怎么搬、顺序是什么**。

## 0. 结论

1. CDPR 已经站在 0488 上，本次不需要重搬 352 个脚本，实际增量是 **238 个服务端脚本文件、+10178 / -4542 行**，另有启动脚本 71 个文件（+2518 行）、客户端脚本 34 个文件（+914 行）。
2. 增量里 **约 7.3k 行落在 CDPR 已有脚本目录**（65 个模组），这部分是"改现有文件"，不是"新建模组"。
3. **最先要做的不是配方，是 util 公共层**：CDR `util/` 的 38 个函数里有 23 个在 CDPR 不存在，对应 **256 处调用**。这一层不补，搬过去的脚本会直接报错。
4. 有 **同名不同签名** 的坑：CDPR 的 `cutting(input, outputs, path)` / `fermenting(path, result, ...)` 与 CDR 的 `cutting(event, input, outputs)` / `fermenting(e, results, inputs, ...)` 名字一样、参数不同。照抄调用会静默走错重载。
5. 增量代码引用了 **34 个 CDPR 里不存在的命名空间**：10 个是换 ID 可机械替换，20 个是模组根本没进包（应放弃或等维护者决定），4 个需人工核对。
6. Vv 不能当"九成现成"用：按内容 ID 口径，Vv 覆盖 CDR main 的 41.0%，覆盖 **本次增量** 的 18.8%。只有 3 个模组的增量可以照 Vv 改，2 个可拿 Vv 打底，其余要从 CDR 重写。

## 1. 口径与复现

- **比对基准**：CDR `v0.4.8.8`（`e75f52b1`，2026-05-01）→ CDR `main`（`45ee7159`，2026-11-27）。目标侧为本仓库 `main`（`d338cdc`，2026-11-29）。
- **增量**取 `git diff --numstat` 的真实增删行数，不用文件数，避免"一个文件改一行"和"整文件重写"被同等对待。
- **可接性分桶**：按目标侧是否已有同名脚本目录、以及模组是否在 `kubejs/config/createdelight_pack_integrity_expected.json` 的预期清单里判定。
- **内容覆盖**用脚本里出现的 `namespace:path` 标识符集合比对。这个口径会受命名空间换版影响（例如 `createdelight:` 全部改成 `createdelightcore:` 会把老内容算成"新增"），因此只用于横向比较，**不代表完成度**。
- 复现脚本见[附录](#附录a-复现脚本)。

## 2. 增量总量

| 区域 | 可接性 | 文件 | +行 | -行 | 涉及模组 |
| --- | --- | ---: | ---: | ---: | ---: |
| server_scripts | 目标已有目录 | 174 | 7626 | 2885 | 65 |
| server_scripts | 包内有模组、缺脚本目录 | 9 | 383 | 31 | 5 |
| server_scripts | 模组不在包内 | 55 | 2280 | 2226 | 20 |
| startup_scripts | 启动脚本（按目录组织） | 71 | 2518 | 836 | 8 |
| client_scripts | 客户端脚本 | 34 | 914 | 152 | 7 |

结论：**真正要写的服务端增量约 8.0k 行**（前两桶合计 8009 行），第三桶 2280 行多数应放弃。启动脚本的 2518 行主要是 `creative_tab/`（31 个文件）与 `@recipes/`（16 个文件），属于注册与 schema，需单独一轮。

## 3. 硬障碍

### 3.1 util 公共层缺失（P0）

CDR `util/` 有 14 个文件、38 个函数；CDPR 只有 `util/recipes.js` 的 4 个移除函数和一个 `fluid_tag_ingredient`。按调用次数排序的前几项：

| 函数 | 定义位置 | main 中调用 | CDPR 是否已有 |
| --- | --- | ---: | --- |
| `FluidIngredients` | `util/recipes.js` | 43 | 否 |
| `brewingAndPouring` | `util/respite.js` | 38 | 否 |
| `combination` | `util/refurbished_furniture.js` | 26 | 否 |
| `baking` | `util/refurbished_furniture.js` | 26 | 否 |
| `frementing_3` | `util/brewinandchewin.js` | 19 | 否 |
| `dumpling` | `util/festival_delicacies.js` | 18 | 否 |
| `freezing` | `util/ratatouille.js` | 13 | 否 |
| `pouring` | `util/respite.js` | 13 | 否 |
| `threshing` | `util/ratatouille.js` | 12 | 否 |
| `make_cake` | `util/recipes.js` | 12 | 否 |
| `metal_production_line_5` | `util/metallurgy.js` | 8 | 否 |

合计 **23 个函数、256 处调用**在 CDPR 无实现。注意 `crushing_ore`、`package_item`、`recipe_id_part` 在当前 main 里调用次数为 0，可以不迁。

### 3.2 同名但签名不同（隐蔽错误来源）

CDPR 里已经存在这些名字，但它们是模组脚本内的局部箭头函数：

| 名字 | CDPR 现有签名 | CDR 的签名 |
| --- | --- | --- |
| `cutting` | `cutting(input, outputs, path)`（`mynethersdelight`、`neapolitan`、`netherexp`） | `cutting(event, input, outputs)` |
| `fermenting` | `fermenting(path, result, ingredients, baseFluid, ...)`（`brewinandchewin`）、`fermenting(path, results, ingredients, processingTime, heatRequirement)`（`createdieselgenerators`） | `fermenting(e, results, inputs, processingTime, heatRequirement)` |

处理原则：**不要把 CDR 的 util 函数原名塞进 CDPR 全局**。要么统一加前缀（如 `cdr_cutting`），要么在迁入模组时显式改调用点。否则同名函数互相覆盖，表现是"配方能加载但产物不对"，比报错更难查。

### 3.3 命名空间失效（34 个）

增量脚本引用了 105 个命名空间，其中 34 个不在本包预期清单里。

**可机械替换（10 个）**

| 旧 | 新 | 说明 |
| --- | --- | --- |
| `createdelight` | `createdelightcore` | 2194 处，最大的机械改写项 |
| `alexscaves` | `alexscavesup` | 348 处，Alex's Caves Up |
| `alexsmobs` | `alexsmobsup` | 67 处 |
| `casualness_delight` | `casualnessdelight` | 去下划线 |
| `miners_delight` | `minersdelight` | 去下划线 |
| `some_assembly_required` | `someassemblyrequired` | 去下划线 |
| `northeast_china_delight` | `northeastchinadelight` | 去下划线 |
| `create_mob_spawners` | `createmechanicalspawner` | 换模组 |
| `fluidlogistics` | `createadditionallogistics` | 换模组 |
| `expatternprovider` | `extendedae` | ExtendedAE 承接 |

**包内没有（20 个）**：`cosmopolitan`、`farmersrespite`、`festival_delicacies`、`oceanic_delight`、`cavedelight`、`seasonals`、`frycooks_delight`、`create_oppenheimered`、`nethervinery`、`quality_food_fluids`、`cataclysm`、`applied_armorer`、`create_armorer`、`more_mod_tetra`、`dreadsteel`、`blackknightarmor`、`sereneseasons`、`vvaddon`、`tetracelium`、`kinetic_pixel`。这些与[逐模组清单](mods.md)的既有取舍一致，**不应因为本次移植重新引入**。

**需人工核对（4 个）**：`ncc`、`railways`、`lychee`、`ldlib`（多为库或未接入模组的内部命名空间）。

### 3.4 写法漂移

对 175 个目标侧已存在的服务端脚本统计：

| 漂移点 | 出现次数 | 涉及文件 |
| --- | ---: | ---: |
| `createdelight:` 旧命名空间 | 2425 | 134 |
| `forge:` 旧标签 | 695 | 73 |
| `.withChance(` 概率输出 | 111 | 36 |
| `event.recipes.kubejs` | 6 | 2 |
| `event.custom(` | 11 | 4 |

改写规则以 [KubeJS 指南](../development/kubejs.md) 为准：命名空间统一 `createdelightcore:`、标签换 `c:`、概率输出用 `CreateItem.of(item, chance)`、自定义配方 ID 按类型分段。

## 4. Vv 能复用多少

| 策略 | 模组数 | 增量行 | Vv 已覆盖的新增 ID |
| --- | ---: | ---: | ---: |
| 从 CDR 重写 | 52 | 6500 | 36 / 1114 |
| 不做（模组未接入） | 17 | 2513 | 211 / 629 |
| Vv 打底 + CDR 补 | 2 | 526 | 76 / 131 |
| 新建脚本目录 | 5 | 383 | 5 / 49 |
| 照 Vv 改 | 3 | 256 | 48 / 73 |

可以照 Vv 改的只有三个：`Create Northstar`（65%）、`Lightmans Currency`（75%）、`Functional Storage`（100%，但增量仅 1 行）。`Tetra`（60%）与 `Gateways`（50%）适合拿 Vv 当骨架再补 CDR 的新内容。

**不要把 Vv 当整体基线。** 按文件名口径 Vv 覆盖 CDR main 的 45.7%，按内容 ID 口径 41.0%，对本次增量只有 18.8%。Vv 的价值在于"1.21.1 的写法示例"，不是"内容已经齐了"。

## 5. 建议顺序

### P0 铺底（不产出玩法）

1. 重建 `util/`：先迁 `recipes.js` 的 `FluidIngredients`、`make_cake`、`blast_and_smelting`、`remove_recipes_mod`，再迁 `respite.js`（`brewingAndPouring`、`pouring`）、`refurbished_furniture.js`（`combination`、`baking`、`toasting`）、`ratatouille.js`（`freezing`、`threshing`）、`brewinandchewin.js`（`frementing_3`）。统一前缀，避免 3.2 的覆盖。
2. 建一个一次性的改名脚本，处理 `createdelight:` → `createdelightcore:`、`forge:` → `c:`、`.withChance(` → `CreateItem.of(`，只对本次迁入的文件执行，逐条 review。
3. 验收：空跑 `/reload`，日志无 `server_scripts` 报错；`npm run format:js:check` 通过。

**进展：已落地 `kubejs/server_scripts/util/legacy_recipes.js`（priority 500）。**

已实现 12 个函数，覆盖增量里 256 处 util 调用中的约 141 处：

| 函数 | 增量调用 | 落地方式 |
|---|---|---|
| `FluidIngredients` | 43 | 转调 CDPR 既有 `fluid_tag_ingredient` |
| `combination` | 26 | `refurbished_furniture.cutting_board_combining`；两输入时补 `create.deploying` 供机械臂复用 |
| `baking` | 26 | `refurbished_furniture:oven_baking` + `ratatouille.baking` |
| `freezing` | — | `ratatouille.freezing` + `create_dragons_plus.freezing`（不设时间，父 schema 未声明） |
| `cdr_cutting` | — | `farmersdelight:cutting` 的 1.21.1 形状：`tool: { tag: c:tools/knife }`、`result[].item.{id,count}`，支持概率 |
| `threshing` | — | `ratatouille.threshing` + 补切配方 |
| `cdr_fermenting` | — | `createdieselgenerators.basin_fermenting` / `bulk_fermenting`，兼容两种参数顺序 |
| `blast_and_smelting` | — | `event.blasting` / `event.smelting` 位置参数 |
| `package_item` | — | 双向 `kubejs.shapeless` |
| `toasting` | — | `refurbished_furniture:toaster_heating` |
| `make_cake` | — | `create.deploying` |
| `remove_recipes_mod` | — | 按模组前缀批量移除 |

三处必须按 1.21.1 改写、否则静默失效的点：`result` 一律 `{ id, count }`（不是 `item`）；`heat_requirement` 在 `create:base/processing` 里是 `excluded`，只能用 `.heated()` / `.superheated()`；`processing_time` 在 `processing_unwrapped` 系 schema 上不确定，故不链式设置。

仍未实现（需先补模组，否则无意义）：`brewingAndPouring`(38)、`pouring`(13)、`dumpling`(18)、`wonton`(4)；`frementing_3`(19)、`metal_production_line_*` 与 `entity_melting`(21)、`getDirection`(1)、`dragonsPlus`(1) 待下一轮补齐。

静态校验：`node --check` 通过、Prettier 通过、所用 builder 均有仓库内用例或包内 schema。**尚未实机 `/reload` 验证。**

### P1 地基与最大件

按"后续内容依赖它"排序，而不是按行数：

| 顺序 | 模组 | 增量行 | 依据 |
| ---: | --- | ---: | --- |
| 1 | `Create` | 343 | 大量模组配方引用 Create 类型与标签 |
| 2 | `Farmer Delight` | 382 | 食物类模组的公共前置 |
| 3 | `Create Delight` | 252 | Core 命名空间，牵动全局 ID |
| 4 | `mbd2` | 1487 | 单模组最大增量，但独立 |
| 5 | `Northstar` | 1384 | 新增文件为主，独立 |
| 6 | `Tetra` | 486 | 有 Vv 60% 可打底 |

### P2 中件批量（每个 50–250 行）

`Youkai's Homecoming` 238、`Alex's Cave` 237、`Create Mob Spawners` 218、`Quality Food` 214、`ratatouille` 200、`Collectors Reap` 177、`Lightmans Currency` 132、`Brewin and Chewin` 126、`Create Northstar` 123、`Bakeries` 111、`Create Fluid Logistics` 106、`Create Cafe` 90、`Ice and Fire` 64、`Neapolitan` 57、`Vinery` 56。

其中 `Bakeries`、`Youkai's Homecoming` 在[当前迁移状态](status.md)里已有专项记录，先读那段再动手，避免重复实现。

### P3 尾巴（577 行，42 个小模组）

多数是 1–40 行的标签与零散配方，适合批量处理。

### 单独一轮：启动与客户端

- `startup_scripts/creative_tab/` 31 个文件、`@recipes/` 16 个文件：涉及注册与 schema，改错会让物品不出现在创造栏或配方无法解析，需完整重启验证。
- `client_scripts/ponder/` 20 个文件：Ponder 场景，与配方无关，可最后做。
- `Custom/` 1012 行增量：**不要整目录搬**。CDPR 已把其中食物行为落到 `createdelightcore/food_events.js`（冰棍冻结、纸杯返还等），整目录搬会重复注册事件。先逐条比对现有实现，只补缺口。该目录定义的 46 个函数在当前 main 里没有被 `Custom/` 之外的脚本调用，因此它可以最后做，不会阻塞模组移植。

## 6. 工作量估算

按行数与模组数粗估（含改写、调 ID、reload 验证，不含美术与任务）：

| 批次 | 内容 | 估算 |
| --- | --- | ---: |
| P0 | util 层 + 改名工具 | 2–3 人日 |
| P1 | 6 个大件（约 4.3k 行） | 8–12 人日 |
| P2 | 15 个中件（约 2.1k 行） | 4–6 人日 |
| P3 | 42 个小模组（约 0.6k 行） | 2–3 人日 |
| 启动/客户端 | creative_tab、@recipes、ponder | 3–5 人日 |
| **合计** | | **19–29 人日** |

这是"能进包并跑通"的量级，不含平衡性调整和旧存档兼容验证。

## 7. 不要做的事

- 不要为 `C` 桶的 20 个失效命名空间新建脚本目录，那等于把已决定不接入的模组偷偷装回来。
- 不要直接覆盖 CDPR 现有模组文件。增量是"补差"，很多模组 CDPR 已有独立实现（见[逐模组清单](mods.md)），覆盖会丢功能。
- 不要用 `e.remove()` / `e.removeById()`，统一走 `remove_recipes_id` 等既有助手。
- 不要在特性分支上跑全量 packwiz 重建；本次只改 `kubejs/`，不需要动 `index.toml`。

## 8. 验收

1. `/kubejs reload server_scripts` 后日志无脚本错误，重点搜缺失函数名与 `null`。
2. 每个模组抽 2–3 条新增配方，在 JEI 能查到并能实际合成。
3. `npm run format:js:check` 通过。
4. 改到启动脚本时完整重启，确认创造栏分类与配方 schema 生效。

## 附录A 复现脚本

脚本在本机 `Create-Delight-Project-Rebirth-Dev/scripts/` 下，均读取 `_port_paths.py` 的路径配置：

| 脚本 | 用途 |
| --- | --- |
| `cdr_to_cdpr_delta_buckets.py` | 增量按可接性分桶，输出 `delta_buckets.json` |
| `cdr_to_cdpr_util_deps.py` | util 函数依赖与缺口统计 |
| `cdr_to_cdpr_namespace_audit.py` | 失效命名空间与 `Custom` 外部依赖 |
| `cdr_to_cdpr_namespace_map.py` | 命名空间改名映射 |
| `cdr_to_cdpr_modset_diff.py` | 两边模组集合与版本对照 |
| `cdr_to_cdpr_strategy.py` | 逐模组策略表与汇总 |

运行方式（PowerShell，在本机脚本目录）：

```powershell
$env:PYTHONIOENCODING = "utf-8"
python cdr_to_cdpr_delta_buckets.py
python cdr_to_cdpr_util_deps.py
```

中间产物（`port_scan_v2.json`、`delta_buckets.json`、`namespace_map.json`、`strategy.json`）写在 `.tmp-portscan/`，可随时重算。
