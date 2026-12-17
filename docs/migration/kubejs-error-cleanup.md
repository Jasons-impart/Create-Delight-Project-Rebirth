# KubeJS 报错清理待办（CDPR 1.21.1 移植）

验收口径：实例 `logs/kubejs/server.log` 里 `[ERROR] ! ` 开头的条目数。
基线：815（2026-12-05 15:58）→ 641（16:26）
当前：641，未验收最新一轮（含 Tetra 130 个删除标记移除）

## 已完成

| 批次 | 文件 | 改动 |
|---|---|---|
| 1 | `server_scripts/ported_cdr/util/brewinandchewin.js` | `brewinandchewin:fermenting` 改为 1.21 schema：`base_fluid{amount, ingredient{id}, unit}` / `result{amount, id}` / `unit`，去掉 `recipe_book_tab` |
| 1 | 同上 | `createdieselgenerators:basin_fermenting` / `bulk_fermenting`：`processingTime`→`processing_time`，`results[{fluid,amount}]`→`[{id,amount}]`，流体原料补 `type:'fluid_stack'`；`keg_pouring` 改 custom json |
| 2 | `server_scripts/ported_cdr/util/respite.js` | farmersrespite 3.0.1 删除 `kettle_pouring`；煮茶改 `event.custom(farmersrespite:brewing)`，倾倒统一走 `brewinandchewin:keg_pouring` |
| 3 | `server_scripts/ported_cdr/util/ratatouille.js` | `refurbished_furniture:freezer_solidifying` 4 参构造不存在，改 json：`ingredient{...}` / `result{count,id}` / `time` |
| 4 | `server_scripts/ported_cdr/util/_json.js`（新增） | `cdItemExists` / `cdFluidExists` / `cdIngredientJson` / `cdIngredientsJson` / `cdSkipRecipe` |
| 5 | `config/createdelightcore-common.toml` | `recipeRemoveMissingIdMode`：`STRICT` → `WARN` |
| 6 | `startup_scripts/_tab_helpers.js` | `cdTabAdd` 加同页去重（id+count+components），整批失败退回逐条 add，避免"一整批消失" |
| 7 | `kubejs/assets/*` | 补 `createdelight`（43 模型/336 贴图/lang）、`northeast_china_delight`；按 1.21 modId 改名复制 `casualnessdelight`、`minersdelight`、`extendedae`（65 处 id 改写）、`alexscavesup`、`create_mechanical_spawner` |
| 8 | `kubejs/data/tetra/**` | 移除 130 个 `{"replace": true}` 删除标记（Tetra 7.0 会当空对象合并，清空 slots/type），备份在 `docs/generated/tetra-replace-markers-backup/`（Git 忽略） |

## 待办（按优先级）

### A. `create:sequenced_assembly` 34 条
- 现象：`Unable to set 'sequence: nested_recipe[]' ... Can't parse recipe from {type: create:deploying, ingredients: NativeArray, results: NativeArray}`
- 根因：`server_scripts/util/recipes.js` 的 `cd_step_deploying` / `cd_step_filling` / `cd_step_pressing` / `cd_step_cutting` 返回**裸 json**，KubeJS 7 要求传 `event.recipes.create.deploying(...)` 这类 recipe 对象
- 改法：`cd_step_*(create, result, ...)` 加首参，内部 `create.deploying(cd_item_out(result), [cd_item_in(a), cd_item_in(b)])`；调用点都已有 `const create = event.recipes.create`，逐个补首参
- 涉及：`mods/create_fantasizing/recipes.js`（#68/#81 等）、`ported_cdr/**` 里所有 `sequenced_assembly`

### B. cooking / shaped / shapeless / mechanical_crafting 40 条
- `farmersdelight:cooking`：参数位序变了，报 `Unable to set 'result: item_stack' to '1.0'`；对 1.21 的 KubeJS 插件确认签名后统一改
- `kubejs:shaped` / `shapeless`：`alexscaves:sweetberry_ice_cream_scoop` 等 id 在 1.21 不存在 → 用 `cdItemExists` 跳过
- `create:mechanical_crafting`：5 条，待看具体报错

### C. `create:mixing` 11 + `create:filling` 3
- `cosmopolitan:*` 流体不存在 / ingredient 为空数组（`Component 'ingredient' is not allowed to be empty`）
- 改法：写配方前 `cdFluidExists` / 过滤空 ingredient

### D. 零散单条
`ported_cdr/tetra/mmt_curios_scrolls.js#68`、`legend_scrolls.js#97`、`lightmanscurrency/economic.js#50`、`improvedmobs/system.js#9`、`mbd2/order_deliverer.js#540`、`iceandfire/trade.js#2`、`iceandfire/dragon_steel.js#8`、`netherexp/recipe.js#29`、`mynethersdelight/compat.js#6`、`festival_delicacies/*`、`dungeonsdelight/recipe.js#11`、`someassemblyrequired/sandwich_spouting.js#6`

## 纹理/模型尾巴
- 11 条 `Invalid path in pack`：`tetra:textures/item/module/default_glow (1).png` / `(2).png` / `gui/draft (3).png` / `more_mod_tetra:...mmt_iron_staff/冰霜.png` —— 1.21 资源路径不允许空格/括号/中文，重命名或移除
- `createdelightcore:models/block/snowman_cooler/{block,block_with_blaze,flame}.json` 3 个方块模型加载失败
- `traveloptics` 34 个模型失败 = mod 自带，不在 kubejs

## 启动 / 验收
- 启动：PCL（`ShowWindow(6→9)` + `AttachThreadInput` 抢前台，再点「启动游戏」）；不要用 `launch_cdpr_wmi.ps1`
- 同步：`robocopy <repo>\kubejs <inst>\kubejs /MIR /NFL /NDL /NJH /NJS /NP`
- 验收：`logs/kubejs/server.log` 的 `[ERROR] ! ` 条目数 + `logs/latest.log` 的 `Loaded \d+/\d+ KubeJS`
