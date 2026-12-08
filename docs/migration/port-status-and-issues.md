# CDR → CDPR 全量移植：当前状态与问题汇总

> 生成时间：2026-12-05
> 分支：`feat/cdr-main-port`
> 目标实例：`D:\CDPR移植\Create-Delight-Project-Rebirth`（MC 1.21.1 / NeoForge 21.1.251）
> 移植源：`D:\CDPR-git-dev\Create-Delight-Remake`（MC 1.20.1 / Forge，v0.4.8.8 → main）

---

## 一、当前结论（先看这里）

**整合包已经能进世界，且三侧脚本零加载错误、无崩溃。**

最近一次启动（2026-12-05 11:26 起）验证结果：

| 指标 | 结果 |
|---|---|
| KubeJS startup | `Loaded 101/101 ... 0 errors, 17 warnings` |
| KubeJS client | `Loaded 43/43 ... 0 errors, 0 warnings` |
| KubeJS server | `Loaded 464/464 ... 0 errors, 2 warnings` |
| 配方总数 | `Loaded 21299 recipes` |
| 进度总数 | `Loaded 13987 advancements` |
| 内置服务端 | `Starting integrated minecraft server version 1.21.1` → `Time elapsed: 1363 ms` |
| 崩溃 | 无（`Game crashed` 计数 0） |

也就是说：**原来 09:41 那批 `addAdvancedToAll` 报错、以及后面 Sodium「config could not be found」崩档链，全部消失。**

---

## 二、本轮（12-05 后半段）修掉的问题

### 1. 注册期「Adding duplicate key」崩档（本次最关键）

**现象**：启动到注册阶段直接崩，`crash-reports\crash-2026-12-05_11.03.50-fml.txt`：

```
java.lang.IllegalStateException: Adding duplicate key
  'ResourceKey[minecraft:fluid / createdelightcore:fuel_mixtures]' to registry
```

**根因**：命名空间批量替换（`createdelight:` → `createdelightcore:`，2480 处）把整合包自建注册的 ID 改成了 CDC 2.0.0.7 **已经自带**的 ID，KubeJS 再注册一次就撞库。

**关键坑**：KubeJS 的注册事件**先于** CDC 执行，所以运行时用 `BuiltInRegistries.*.containsKey()` 检测是查不到的（那时 CDC 还没注册），必须用**静态白名单**判断。

**修复**：
- 新增 `kubejs/startup_scripts/ported_cdr/_root/00_cdc_ids.js`：从 `createdelightcore-2.0.0.7.jar` 的 lang/data 提取 **659 个** 已占用 ID 片段，写成 `global.CDC_IDS`。
- `kubejs/startup_scripts/util.js` 新增 `global.cdRegistryAnyExists(id)`（先查 CDC_IDS，再查 ITEM/BLOCK/FLUID/MOB_EFFECT/SOUND_EVENT/ATTRIBUTE/PARTICLE_TYPE）与 `global.cdSafeCreate(event, id, ...)`（已存在则返回空壳 builder，链式调用安全跳过）。
- 以下注册点改走 `global.cdSafeCreate`：`register_metal_dust.js`、`register_crushed_metal.js`、`register_air_armors.js`、`register_orbital_telemetry_scanner.js`、`register_virtual_satellite.js`、`registry_fluid.js`（含咖啡流体直连创建）、`registery_mob_effect.js`、`crop.js`、`registery_sound.js`、`registry_machine.js`。
- `registry_fluid.js` 的 `simpleFluid`/`textureFluid` 增加 `cdEmptyFluid()` 空壳守卫；`registry_item.js`/`registry_block.js` 的 `register()` 守卫也接上 `cdRegistryAnyExists`。

### 2. 战利品表解析失败 49 条 → 0

`kubejs/data/**` 里 1.20 写法 `{"type":"minecraft:loot_table","name":"..."}`，1.21 要求键名是 `value`。
已用脚本递归改写 **49 个条目**，复测 `LootDataType` 报错归零。

### 3. refurbished_furniture 配方 104 条 → 0

1.21.1 的 `refurbished_furniture-neoforge-1.21.1-1.0.22` 用 `ItemStack.CODEC`（`id`/`count`）与 `{count, ingredient}` 材质结构：
- `util/refurbished_furniture.js`：`result: {count, item}` → `{count, id}`
- `refurbishedfurniture/workbench.js`：`materials` 包成 `{count, ingredient:{item|tag}}`，`result` 改 `{id, count}`

### 4. 其它零散修复

- `util.js` 空壳 builder 补 `maxDamage`（`register_air_armors.js#11` 报 `Cannot find function maxDamage`）
- `tetra/apotheosis_fallen_compat.js`：`taClasses` → `cdFallensClasses`，解决 `redeclaration of var taClasses`
- `util/trade.js`：`e.removeModdedTrades` 加 `typeof` 存在性守卫（MoreJS 1.21 无此方法）
- `farmersrespite/milk_tea.js`：加流体存在守卫

---

## 三、仍然存在的问题（按根因分组）

> 全部是**警告/错误日志级**，不影响进世界，也不崩档；但会造成「配方缺失 / 内容缺件」。
> 详细逐条清单见 `docs/generated/runtime-errors-latest.txt`（Git 忽略）。

### A. 配方层（主因：1.21 内容改名 / API 签名变化）— 合计约 370 行日志、61 条解析失败

| # | 现象 | 条数 | 位置 | 根因与建议 |
|---|---|---|---|---|
| A1 | `brewinandchewin:fermenting` / `createdieselgenerators:basin_fermenting` / `bulk_fermenting` 创建失败 | 19×3=57 | `server_scripts/ported_cdr/util/brewinandchewin.js` L39 / L46 / L147 | 基础流体 `brewinandchewin:egg_grog`、`brewinandchewin:vodka` 等在 **BrewinAndChewin 4.5.0** 已改名或不存 → 需按 4.5.0 的流体 ID 重映射，或对这些条目停用 |
| A2 | Create 混合器「流体输入超过 2 个」 | 52 + 6 | `farmersrespite/milk_tea.js#57`、`custom/cookie.js#82` | Create 6 的 `mixing` 最多支持 **2 个流体输入**（1.20 可 3 个）→ 需拆配方或把一种流体换成物品 |
| A3 | `farmersrespite:brewing` 5 参构造不存在 | 20 | `util/respite.js#18` / `#21` | farmersrespite 3.0.1 的 `brewing` 签名变更 → 需查新重载（参数：输入流体、物品数组、输出流体、时间、经验） |
| A4 | `refurbished_furniture:freezer_solidifying` 4 参构造不存在 | 10 | `util/ratatouille.js#20` | 该配方已改为 `freezing`/新构造 → 需查 1.0.22 的 recipe 注册器 |
| A5 | `create:filling` / `kubejs:shapeless` 里把**物品**当**流体/物品**读 | 4 + 9 | `cosmopolitan/recipe.js#97/#100/#112/#120` | `alexscaves:..._ice_cream_scoop`、`cosmopolitan:...` 在 1.21 侧已改类型或不存在 → 需逐个核对 |
| A6 | `create:sized_fluid_ingredient` 读取失败 | 已并入 A5 | `cosmopolitan/recipe.js` | Create 6 的 `SizedFluidIngredient` 结构变化 |

### B. 启动层（6 条，不影响启动）

| # | 现象 | 位置 | 说明 |
|---|---|---|---|
| B1 | `Cannot convert {Mold:"createdieselgenerators:bowl"} to int` | `startup_scripts/ported_cdr/creative_tab/createdieselgenerators.js#2` | 1.20 的 NBT 写法进创造标签页；1.21 要 `"id[component]"` 字符串形式 |
| B2 | `Cannot convert {Damage:0,HideFlags:1,"double/basic_hammer_left_...}` | `startup_scripts/ported/creative_tab/tetra.js#6` | 同上，Tetra 模块化物品 NBT → 需改组件写法 |
| B3 | `Java class "io.github.jasonsimpart.Config" has no public instance field or method named "moneyChain"` | `startup_scripts/ported_cdr/utils/money.js#10` | CDC 2.0.0.7 的 `Config` 已无 `moneyChain`（只有 `isInvalidResourcePathFilterEnabled`）→ 代码已 try/catch 回退默认值 `main`，功能上等价 |

### C. 资源/模组自身告警（非移植代码导致）

| # | 现象 | 条数 | 说明 |
|---|---|---|---|
| C1 | `mutil DataStore` 数据合并报错 | 95 | Tetra 侧数据合并（多为 CDC/CDR 未提供的材料命名空间），不崩档 |
| C2 | `ModelManager` 模型缺失 | 37 | `everyxhotpot:hotpot_test_bench`、`struts:girder_strut_structure`、`createdelightcore:sprinkler|dryer|smart_humidity_regulator|order_board|supply_commission_table` 等贴图/模型未提供 |
| C3 | GuideME 图标缺失 | 4 | 页头引用 `ae2:creative_item_cell`、`extendedae:infinity_cell`（1.21 已移除该物品） |
| C4 | `Access transformer file accesstransformer.cfg provided by mod irisflw does not exist!` | 1 | `irisflw` 模组自身打包问题 |
| C5 | FancyMenu 拉取远端公告失败 | 1 | 访问 GitHub raw 的 `announcement.md` 网络不通，非致命 |

### D. 尚未移植完的功能面（功能缺失，不报错）

| # | 项目 | 现状 |
|---|---|---|
| D1 | 食物数值/效果体系 `modifier_item.js`（614 行） | 仍是 `.js.disabled`；1.21 需用 DataComponent 重写，`ItemModifications.components` 签名未探明 |
| D2 | `attach_capability.js` / `forge_event.js` / `effectInWorkbench.js` | 停用（1.21 无 `CapabilityEvents` / `NeoForgeEvents` / `ClientEvents.init`） |
| D3 | 卫星导航 UI（LDLib2 `UIProject`/`LDLibUI`） | 整块跳过，UI 功能缺失 |
| D4 | 5 处 1.21 不存在事件 | 植物油瓶高优先级数据包、`openholo` 命令、打磨机/研钵右键、OEV 配方价值 → 已注释停用 |
| D5 | TAC（TaCZ） | 三件套已移出 `mods-disabled`，**物品注册未做**（用户曾要求"只保留 item 用于合成"） |
| D6 | `kubejs/assets/createdelight/`（232 文件） | 仍是废弃命名空间，未并入 `createdelightcore` |
| D7 | `bc_particle` | PCL 警告「Fabric 模组」，jar 实际不在 `mods`，仅剩 `config/bc_particle` 目录 |

---

## 四、需要你拍板的三件事

1. **`tetra_data_kubejs-1.21-1.21.1-1.3.2.jar` 是否保留**：它是当前 `mods` 里**唯一不属于 CDR 398** 的 jar，但它是 Tetra 7 的 KubeJS 数据桥（`TetraDataKubejs` 把 `KubeJS File Resource Pack [data]` 的 tetra 数据喂给 `MergingDataStore`）。删掉 → 移植过来的 tetra 数据整批读不到。
2. **是否继续处理 F 盘之外的 modId 差集**：目前「实例有而 CDR 无」75 个、「CDR 有而实例无」76 个（完整清单见 `docs/migration/missing-mod-list.md`）。你说过"只看 F 盘 dist 里面的"，所以这条一直没动。
3. **A1~A6 这批配方要不要逐条重写**：约 61 条解析失败 + 200 余条脚本报错，需要逐个对照 1.21 侧模组源码改签名/改流体 ID，工作量最大；如果优先"能玩"，可以先批量加存在性守卫让它们静默跳过（会少量缺配方）。

---

## 五、复现与验证方式

```powershell
# 启动（唯一可用方式，WMI 投递，-Xms2G -Xmx8G，自带 quickPlay 进"新的世界"）
pwsh -NoProfile -File D:\CDPR-git-dev\Create-Delight-Project-Rebirth-Dev\scripts\launch_cdpr_wmi.ps1

# 同步仓库脚本到实例（必须用 robocopy /MIR，Copy-Item -Recurse 会留旧文件并产生嵌套目录）
& "$env:SystemRoot\System32\robocopy.exe" `
  'D:\CDPR-git-dev\CDPR-Port\kubejs' `
  'D:\CDPR移植\Create-Delight-Project-Rebirth\kubejs' `
  /MIR /NFL /NDL /NJH /NJS /NP
```

判读日志：`D:\CDPR移植\Create-Delight-Project-Rebirth\logs\latest.log`
崩溃报告：`D:\CDPRV\crash-reports\`

---

## 六、本轮涉及的关键文件

- `kubejs/startup_scripts/ported_cdr/_root/00_cdc_ids.js`（新增，659 个 CDC 已占用 ID）
- `kubejs/startup_scripts/util.js`（`cdRegistryAnyExists` / `cdSafeCreate`）
- `kubejs/startup_scripts/ported_cdr/_root/registry_fluid.js`（流体守卫 + 咖啡流体）
- `kubejs/startup_scripts/ported_cdr/_root/registery_mob_effect.js`、`crop.js`、`registery_sound.js`、`registry_machine.js`
- `kubejs/startup_scripts/ported_cdr/custom/register_{metal_dust,crushed_metal,air_armors,orbital_telemetry_scanner,virtual_satellite}.js`
- `kubejs/server_scripts/ported_cdr/util/refurbished_furniture.js`、`refurbishedfurniture/workbench.js`
- `kubejs/server_scripts/ported_cdr/util/trade.js`、`tetra/apotheosis_fallen_compat.js`、`farmersrespite/milk_tea.js`
- `kubejs/data/**`（49 个战利品表条目 `name` → `value`）
