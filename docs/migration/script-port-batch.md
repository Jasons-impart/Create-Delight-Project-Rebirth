# 脚本全量移植批次记录（startup / server）

移植源：`Create-Delight-Remake`（CDR，1.20.1 / Forge）
移植目标：`CDPR-Port`（CDPR，1.21.1 / NeoForge 21.1.251）
落盘位置：`kubejs/{startup,server}_scripts/ported_cdr/<原顶层目录>/<文件>`
生成脚本：`Create-Delight-Project-Rebirth-Dev/scripts/port_all_scripts.py`（`--apply` 写入）

## 一、移植范围与结果

| 类别 | CDR 源 | 本次移植 | 跳过 | 说明 |
|------|--------|----------|------|------|
| startup_scripts | 117 文件 | 72 | 22 个 `@recipes` 类型桩 + 23 个已存在同名 | 68 个落在 `ported_cdr/`（另 4 个在后续修复中转 `.disabled`） |
| server_scripts | 353 文件 | 206 | 0 | 147 个因 basename 已存在于 CDPR 而跳过 |

累计新增脚本 **271 个 / 约 25.4k 行**。

自动转换命中：
- `forge:` → `neoforge:` 共 104 处（startup 7 + server 97）
- `e.remove({id})` → `remove_recipes_id(e, [...])` 3 处
- `ItemEvents.tooltip` → `ItemEvents.modifyTooltips`、`JEIEvents` → `RecipeViewerEvents`、`new ResourceLocation(` → `ResourceLocation.parse(`、`ForgeEvents` → `NeoForgeEvents`：命中 0（CDR 脚本本就没用这些写法）

## 二、1.20 → 1.21 KubeJS API 差异清单（实测）

以下均为**运行期实测**结论，不是推测。

### 2.1 已改名 / 已确认可用

| 1.20 写法 | 1.21 正确写法 |
|-----------|---------------|
| `item.burnTime = n` | `item.setBurnTime(n)` |
| `item.setCraftingRemainingItemFTBL(x)` | `item.setCraftingRemainder(x)` |
| `JsonIO.write(f, JsonIO.of(obj).getAsJsonObject())` | `JsonIO.write(f, obj)`（直接传 JS 对象） |
| `"multiply_total"`（属性 modifier 枚举） | `"add_multiplied_total"` |
| `new ResourceLocation(` | `ResourceLocation.parse(` |

### 2.2 已彻底移除，需要替代方案

| 1.20 API | 状态 | 处置 |
|----------|------|------|
| `ItemEvents.armorTierRegistry` | 移除。`ItemEvents` 只剩 `modification` / `modifyTooltips` | 删块；空气套装防御/韧性本就 0，语义等价 |
| `ClientEvents.init` | 移除。`ClientEvents` 现有：`generateAssets`、`blockEntityRendererRegistry`、`entityRendererRegistry`、`menuScreenRegistry`、`loggedIn`、`loggedOut`、`tick`、`leftDebugInfo`、`rightDebugInfo`、`atlasSpriteRegistry`、`lang`、`particleProviderRegistry`、`highlight` | Tetra 工作台统计条整体隔离 |
| `CapabilityEvents` | 移除（KubeJS 2101 无该类） | `attach_capability.js` 隔离 |
| `NeoForgeEvents` / `ForgeEvents` | 移除（jar 内无该类） | `forge_event.js` 隔离 |
| `item.foodProperties = food => {...}` | `ItemModifications` 无该字段 | `modifier_item.js`（614 行食物体系）隔离，待用 DataComponent 重写 |
| `item.fireResistant` / `item.maxDamage` / `item.maxStackSize` | 同上，均无 | 同上 |
| `FluidBuilder.thinTexture` / `thickTexture` / `bucketColor` / `createAttributes` / `tickDelay` | 全部移除 | 链式调用删除或用 try 包裹 |
| `CropBlockBuilder.dropSeed` | 移除（1.21 由 loot table 控制种子掉落） | 删调用 |
| `ArmorItemBuilder.tier` | 移除 | 删调用 |
| `java.*` 全局（小写） | 不存在；且 `Java.loadClass("java.nio.file.Files")` 被 class filter 拦截 | 改用 KubeJS 自带 `JsonIO` |

### 2.3 `ItemModifications` 实际可用成员（从字节码提取）

`setBurnTime`、`setCraftingRemainder`、`setTier`、`setNameKey`、`disableRepair`、`components` / `overrideComponent`、`item` 字段。

> 1.21 的物品属性走 DataComponent 体系；凡 1.20 的属性直赋值写法都要按此重写。

## 三、CDC 包名变更（重要）

CDR 侧 CDC 为 `io.github.jasonsimpart.createdelightcore.*`；CDPR 侧 `createdelightcore-2.0.0.7.jar` **去掉了 modId 段**，全部为 `io.github.jasonsimpart.*`：

| CDR 类名 | CDPR 实际类名 |
|----------|---------------|
| `...createdelightcore.CDConfig` | `io.github.jasonsimpart.Config` |
| `...createdelightcore.content.order.OrderCandidateFinder` | `io.github.jasonsimpart.content.order.OrderCandidateFinder` |
| `...content.order.data.OrderDataKubeBridge` | `io.github.jasonsimpart.content.order.data.OrderDataKubeBridge` |
| `...content.order.OrderGoodsQuality` / `OrderInfo` / `OrderTypeProperties` | `io.github.jasonsimpart.content.order.*`（同名） |

`00_java_classes.js` 已整体重写为 `global.CDPortTryLoad(name)` 容错加载：任一 `Java.loadClass` 失败只警告并返回 `null`，不再让整张类表崩掉连带所有下游脚本。

缺失类（返回 null）：`solsweetpotato.FoodInstance/FoodList`（mod 未装）、`quality_food.config.QualityConfig`（1.21 改名）、`kubejs.registry.RegistryInfo`、`kubejs.recipe.schema.minecraft.ShapedRecipeSchema`。

## 四、隔离清单（4 个 `.js.disabled`）

| 文件 | 原因 | 影响 |
|------|------|------|
| `_root/attach_capability.js` | `CapabilityEvents` 在 2101 不存在 | tetra 充能物品的能量 capability 失效 |
| `_root/forge_event.js` | `NeoForgeEvents` 不存在 | 9 类 tetra 特殊攻击/防御效果的事件分发不绑定 |
| `_root/modifier_item.js` | `foodProperties` / `maxDamage` / `maxStackSize` / `fireResistant` 全部移除 | 614 行食物数值与效果微调未生效 |
| `_root/effectInWorkbench.js` | `ClientEvents.init` 不存在，且依赖 Tetra 7.0 GUI 结构 | Tetra 工作台自定义统计条不显示 |

## 五、验证状态

- **startup**：`Loaded 99/99 KubeJS startup scripts in 4.1 s with 0 errors and 3 warnings`
- **client**：`Loaded 43/43 KubeJS client scripts in 0.3 s with 0 errors and 0 warnings`
- **启动**：`Game took 139–152 seconds to start`，无 crash
- **语法**：`node --check` 全量通过 — startup 移植 68 个 / server 移植 203 个，**0 语法错误**
- **server 运行期**：**尚未验证**。`--quickPlaySingleplayer` 在 FML `forgeclient` 启动链下不生效（参数确实传入并被 ModLauncher 记录，但游戏停主菜单，无世界加载日志）；世界 `porttest` 的 `DataVersion=3955`（1.21.1）本身兼容。桌面接管授权超时，未能走 GUI 进世界。

## 五之二、server 侧静态复核（补）

### 类表容错化

`server_scripts/ported_cdr/_root/00_java_classes.js` 原有 **107 处直接 `Java.loadClass(...)`**，任一失败会连带整张 `CDServerJavaClasses` 崩掉，进而废掉所有引用它的 server 脚本。已全部改为 `global.CDPortTryLoad(...)`，单类缺失只打 `[CDPort] server class missing: <name>` 警告并返回 `null`。

### 已校正的类名（在实例 jar 内实测存在）

| 1.20 写法 | 1.21 实际 |
|-----------|-----------|
| `dev.shadowsoffire.apotheosis.adventure.AdventureConfig` | `dev.shadowsoffire.apotheosis.AdventureConfig` |
| `net.minecraftforge.registries.ForgeRegistries` | `net.minecraft.core.registries.BuiltInRegistries` |
| `net.minecraftforge.items.ItemStackHandler` | `net.neoforged.neoforge.items.ItemStackHandler` |
| `com.lowdragmc.lowdraglib.gui.texture.TextTexture` | `com.lowdragmc.lowdraglib2.gui.texture.TextTexture` |
| `com.tom.createores.OreDataCapability` | `com.tom.createores.OreDataAttachment` |
| `dev.latvian.mods.kubejs.fluid.FluidStackJS` | `dev.latvian.mods.kubejs.core.FluidStackKJS` |
| `net.kayn.fallen_gems_affixes.loot.StaffLootCategory` | `net.kayn.fallen_gems_affixes.util.LootCategoryUtil` |

### 确认无法修正、只能为 null 的类

| 类 | 原因 |
|----|------|
| `com.tacz.guns.api.item.IGun` / `TimelessAPI` / `AttachmentDataUtils` | tacz 三件套已移出（`RegisterGuiLayersEvent` 的 `MixinTransformerError`） |
| `com.github.alexthe666.iceandfire.entity.EntityDragonBase` / `entity.props.EntityDataProvider` | IceAndFireCE 2.0 大改，类已不存在 |
| `com.tarinoita.solsweetpotato.tracking.FoodList` | 该 mod 无 1.21 版，未安装 |
| `de.cadentem.quality_food.config.QualityConfig` | 1.21 版移除该类（`util.QualityUtils` 仍在） |
| `com.lowdragmc.mbd2.api.recipe.ingredient.FluidIngredient` / `SizedIngredient` | mbd2 1.21（`Multiblocked2-1.21-1.21.1-21.0.6.jar`）已移除这两个 API 类 |
| `com.lowdragmc.lowdraglib.gui.widget.SelectorWidget` / `SwitchWidget` / `ResourceBorderTexture` | ldlib2 重写 GUI 体系，无对应类 |

### `e.remove({...})` 复核结论（重要，纠正此前判断）

此前认为「1.21 KubeJS 的 recipes 事件无 `e.remove`」，**该判断错误**。

证据：CDPR 自带的 `kubejs/server_scripts/util/recipes.js` 中，`remove_recipes_id` / `remove_recipes_output` / `remove_recipes_input` / `remove_recipes_type` **全部以 `event.remove({...})` 实现**。`RecipesKubeEvent` 的字节码成员表里没有 `remove` 字符串，是因为它由父类/mixin 注入。

因此 server 侧 17 处 `e.remove({...})`（`cosmopolitan`、`create_bs`、`createaddition`、`createnewage`、`custom/icecream`、`northstar`、`refurbishedfurniture`）**无需改动**；另 10 处 `e.remove(tag, [items])` 属 TagEvent API，1.21 原生支持。

### config 缺口收敛

CDR `config` 287 文件 vs CDPR 272 文件，缺口 61。其中 14 个属整合包层（`tab`、`modpack_defaults`、`ModernUI`、`jei`、`emi` 等）已复制；剩余 47 个是各 mod 自己的 `*-client.toml` / `*-common.toml`，1.21 版会自行生成，**不做跨版本复制**（格式与字段可能已变，复制反而引入不兼容）。

## 六、遗留项

1. `server_scripts` 206 个脚本需在进入世界后观察 `Loaded N/N KubeJS server scripts` 及其错误数——当前只有语法级保证。
2. `modifier_item.js` 需按 DataComponent 重写（`DataComponents.FOOD` / `MAX_DAMAGE` / `MAX_STACK_SIZE` / `FIRE_RESISTANT`）。
3. `attach_capability.js` 若需恢复，应改走 NeoForge `RegisterCapabilitiesEvent` 的 Java 侧注册。
4. `effectInWorkbench.js` 依赖 Tetra 7.0 的 `WorkbenchStatsGui` 新结构，需按 7.0 源码重写。
5. `minecraft:generic.max_health` 等 1.21 已去掉 `generic.` 前缀，`registery_mob_effect.js` 目前未报错但建议核对。

## 七、待办与需要的信息（供下次对话直接对照）

### 需要用户提供的一条信息

启动游戏并进入任意世界后，把日志里这一行发出来：

```
Loaded N/N KubeJS server scripts in X s with Y errors and Z warnings
```

位于 `D:\CDPR移植\Create-Delight-Project-Rebirth\logs\latest.log`。有 Y 个错误时，再搜 `startup_scripts:` / `server_scripts:` 关键字把错误行一起发。

### 待办（按优先级）

| # | 事项 | 阻塞原因 | 预估 |
|---|------|----------|------|
| 1 | server_scripts 206 个运行期验证 | quickPlay 在 FML `forgeclient` 链下不生效；桌面接管授权连续 3 次超时 | 用户进一次世界即可 |
| 2 | `modifier_item.js`（614 行食物数值/效果）按 DataComponent 重写 | `ItemModifications` 已无 `foodProperties`；需按 `DataComponents.FOOD` / `MAX_DAMAGE` / `MAX_STACK_SIZE` / `FIRE_RESISTANT` 重写 | 大 |
| 3 | `attach_capability.js` 恢复 | KubeJS 2101 无 `CapabilityEvents`，需 Java 侧 `RegisterCapabilitiesEvent` | 需改 CDC |
| 4 | `effectInWorkbench.js` 恢复 | 依赖 Tetra 7.0 的 `WorkbenchStatsGui` 新结构 | 中 |
| 5 | `forge_event.js` 恢复 | `NeoForgeEvents` 在 startup 环境不存在；可试移到 `server_scripts` 后验证 | 小 |
| 6 | PCL 两个警告（`bc_particle` 为 Fabric 模组、`just_enough_lightmans_trades` 为 1.20 Forge） | `bc_particle` 的 jar 在 `mods` 根目录找不到，需确认 PCL 指向的实例路径 | 小 |
| 7 | 模型/贴图告警（`everyxhotpot:hotpot_test_bench`、`struts:girder_strut_structure`、`createdelightcore:sprinkler` 等 blockstate 缺模型） | 不阻塞启动 | 中 |

### 已确认无需处理

- `e.remove({...})`：1.21 可用（见五之二）
- `tacz` 物品注册：tacz 三件套已移出，`tab_icons.js` / `gunpack_compat.js` 已有 `hasMod` / `typeof` 保护，不会报错
- 农夫乐事生态、Dreadsteel（已在 CDC 内置）、Create Firearms Patch（仅物品合成）、Black Knight Expansion、Steam 'n' Rails（用重铸版）：按既定口径处理完毕
- config 剩余 47 个 mod 自生成配置：不做跨版本复制
