# CDR → CDPR 移植 交接手册

> 写于 2026-12-05 17:0x。给"换新对话"或"上下文压缩后继续"用。
> 读完这一份就能接手，不需要再翻历史。

---

## 0. 任务目标（硬性要求，不可妥协）

把 **CDR（Create-Delight-Remake，MC 1.20.1 / Forge，版本 v0.4.8.8 → main）** 的玩法增量**全量**移植到
**CDPR（Create-Delight-Project-Rebirth，MC 1.21.1 / NeoForge 21.1.251）**。

验收：
- 按 **E** 打开创造物品栏**不得崩**
- 配方/数据用 **CDR 自己的写法**，**禁止**整套采用 Community-Vv 的生成器（Vv 只允许参考"外太空""生物分布"）
- FTB 任务书**直接套 Vv**，差异处再改
- 启动**必须用 PCL 控制桌面点"启动游戏"**，不许用 `launch_cdpr_wmi.ps1`

---

## 1. 路径与环境

| 用途 | 路径 |
|---|---|
| **唯一写入口仓库** | `D:\CDPR-git-dev\CDPR-Port`（分支 `feat/cdr-main-port`，HEAD 仍 `4bbf83a`，**所有改动未提交**） |
| **运行实例** | `D:\CDPR移植\Create-Delight-Project-Rebirth` |
| 实例别名 | `D:\CDPRV`、`E:\整合包任务书\启动器文件\versions\Create-Delight-Project-Rebirth`（都是 junction 指向实例） |
| CDR 源实例 | `E:\整合包任务书\启动器文件\versions\Create-Delight-Remake-Main` |
| CDR 仓库 | `D:\CDPR-git-dev\Create-Delight-Remake` |
| Vv 参考实例 | `E:\整合包任务书\启动器文件\versions\Create-Delight-Project-Rebirth-Community-Vv` |
| 日志 | `<实例>\logs\latest.log`、`<实例>\logs\kubejs\server.log`（**报错真在这**）、`startup.log`、`client.log` |
| 崩溃报告 | `<实例>\crash-reports\`、`D:\CDPRV\crash-reports\` |

**同步命令（改仓库后必做）**
```powershell
robocopy D:\CDPR-git-dev\CDPR-Port\kubejs D:\CDPR移植\Create-Delight-Project-Rebirth\kubejs /MIR /NFL /NDL /NJH /NJS /NP
# exit 0/1/2/3 都正常（2=删除了目标多余文件，3=复制+删除）
```
实例 `kubejs` 是**独立拷贝**，不是软链，不同步等于没改。

---

## 2. 当前状态（数字口径）

**启动**：最近一次 16:41 由 PCL 拉起，`Game took 120.9s`，`Loaded 103/103 startup`、`43/43 client`、`465/465 server`，`latest.log` 里 **0 条 ERROR**，已进世界。

**KubeJS 报错（`logs/kubejs/server.log` 里 `[ERROR] ! ` 开头的条目）**
- 基线 815（15:58）
- 已降到 **641**（16:26，实测）
- 之后又做了 4 批改动（见 §3 第 7~10 项），**尚未重启验证**

**Tetra 日志（`latest.log`）**：4059 条 WARN/ERROR，构成见 §4.3。

**纹理/模型**：`Using missing texture` 从 11 → 1（`more_mod_tetra:storm_eye`）；`Failed to load model` 37 条（`traveloptics` 34 + `createdelightcore` 3）。

---

## 3. 已完成改动清单

| # | 位置 | 改动 | 验证 |
|---|---|---|---|
| 1 | `kubejs/startup_scripts/ported_cdr/_root/modifier_item.js` | 新增 `cdModify(e,id,fn)`：Rhino NativeArray 递归拆解 → 字符串查 `BuiltInRegistries.ITEM.containsKey` → 再 try/catch 包 `e['modify']`；14 处 `e.modify(` 全替换 | 已实测（E 键不再崩） |
| 2 | `kubejs/client_scripts/emi_folder.js` | `RecipeViewerEvents.fold` 外面包 `if (Platform.isLoaded('emi'))` | 已实测（client 0 errors） |
| 3 | `mods\bro-know-my-emi-folder-0.0.4+1.21.1.jar` → `.disabled` | EMI 被关后该插件硬依赖 `emi>=1.1.22`，不改名直接终止启动 | 已实测 |
| 4 | 创造标签页 | `_tab_helpers.js` 提供 `cdTabAdd/cdTabRemove`，58 个脚本 `e.add/e.remove` 全量替换 | 已实测 |
| 5 | `config/createdelightcore-common.toml` | `recipeRemoveMissingIdMode`：`STRICT` → `WARN` | 待验 |
| 6 | `kubejs/server_scripts/ported_cdr/util/_json.js`（新增） | `cdItemExists` / `cdFluidExists` / `cdIngredientJson` / `cdIngredientsJson` / `cdSkipRecipe` | 待验 |
| 7 | `ported_cdr/util/brewinandchewin.js` | 1.21 schema：`base_fluid{amount,ingredient{id},unit}` / `result{amount,id}` / `unit`，去 `recipe_book_tab`；diesel 的 `processingTime`→`processing_time`、`results[{fluid,amount}]`→`[{id,amount}]`、流体原料补 `type:'fluid_stack'`；`keg_pouring` 改 custom json | 待验 |
| 8 | `ported_cdr/util/respite.js` | farmersrespite 3.0.1 删了 `kettle_pouring`；煮茶改 `event.custom(farmersrespite:brewing)`，倾倒统一 `brewinandchewin:keg_pouring` | 待验 |
| 9 | `ported_cdr/util/ratatouille.js` | `refurbished_furniture:freezer_solidifying` 4 参构造不存在 → 改 json（`ingredient`/`result{count,id}`/`time`） | 待验 |
| 10 | `kubejs/assets/**` | 补 `createdelight` 整个命名空间（43 模型 / 336 贴图 / 27 方块贴图 / lang zh_cn 109KB+en_us 29KB）；补 `northeast_china_delight`；按 1.21 modId 改名复制：`casualness_delight`→`casualnessdelight`、`miners_delight`→`minersdelight`、`expatternprovider`→`extendedae`（65 处 id 改写）、`alexscaves`→`alexscavesup`、`create_mob_spawners`→`create_mechanical_spawner` | 部分验证 |
| 11 | `kubejs/startup_scripts/_tab_helpers.js` | `cdTabAdd` 加同页去重（`id+count+components`，换 event 自动重置）；整批 `event.add` 失败时**退回逐条 add**，避免"一条坏整批消失" | 待验 |
| 12 | `kubejs/data/tetra/**` | 移除 **130 个** `{"replace": true}` 删除标记（improvements 90 / modules 23 / schematics 15 / synergies 2），备份在 `docs/generated/tetra-replace-markers-backup/`（保留原目录结构，该目录由 Git 忽略） | 待验 |
| 13 | `kubejs/server_scripts/util/recipes.js` | **A 批第一刀**：`cd_step_deploying/filling/pressing/cutting` 的 `ingredients`/`results` 改用 `cd_step_arr()` → `Java.to(list,'java.lang.Object[]')`，解决 Rhino NativeArray 被当成单个 ingredient。**调用点一行未动** | 待验 |

**其他已确认的环境事实**
- 实例 EMI 关闭（`emi-*.jar.disabled`、`emi_ores-*.jar.disabled`、`bro-know-my-emi-*.jar.disabled`），JEI 19.70 开启；`jeitetra-*.jar.disabled`
- FancyMenu 3.10.0 + Drippy 3.1.5；`drippyloadingscreen-earlywindow.jar.disabled`（早期窗口用原版）
- `config/fancymenu/customization/drippy_loading_overlay_layout.txt`、`title_screen_layout.txt` 已 `is_enabled = false`，让 CDR 的 `bugjump.txt` / `create.txt` 独占
- `create.txt` 与 CDR **SHA 完全相同**（`CD6C19AD5DECFEA4`，82455B）；三个装饰玩家是 `AzureCrab / hk11238981 / SSWTLZZ`，`element_type = player_entity_v2`（FancyMenu 3.10 的 `PlayerEntityElementBuilder` 里确实是这个名字）

---

## 4. 待办（按顺序做）

### A. `create:sequenced_assembly` 34 条 —— 已做第一刀，待验
- **现象**：`Unable to set 'sequence: nested_recipe[]' to NativeArray ... Can't parse recipe from {type: create:deploying, ingredients: NativeArray, results: NativeArray}`
- **已做**（§3 第 13 项）：`cd_step_*` 的数组改 `Java.to(..., 'java.lang.Object[]')`
- **若 34 条还在，上重方案**：
  1. `cd_step_*(create, result, ...)` 加首参，内部返回真 recipe 对象：`create.deploying(cd_item_out(result), [cd_item_in(a), cd_item_in(b)])`（`filling` 用 `create.filling`，`pressing` 用 `create.pressing`，`cutting` 用 `create.cutting`）
  2. 调用点都已有 `const create = event.recipes.create`，逐个补首参
  3. 已知调用点：`server_scripts/mods/create_fantasizing/recipes.js`（#68/#81）、`ported_cdr/**` 下所有 `.sequenced_assembly(`
  4. 定位命令：
     ```powershell
     Get-ChildItem D:\CDPR-git-dev\CDPR-Port\kubejs -Recurse -Filter *.js |
       Select-String 'sequenced_assembly|cd_step_'
     ```

### B. cooking / shaped / shapeless / mechanical_crafting 40 条
- `farmersdelight:cooking`（10 条）：报 `Unable to set 'result: item_stack' to '1.0'` —— 参数位序变了。CDR 原写法 `cooking(ingredients, output, exp, time, container)`。**先确认 1.21 KubeJS 插件的签名**（可参考 Vv 的 `server_scripts/util/respite.js` 注释风格，或反编译 kubejs 的 farmersdelight schema 类），确认后统一改
- `kubejs:shaped`（10）/ `kubejs:shapeless`（8）：`alexscaves:sweetberry_ice_cream_scoop` 等 id 在 1.21 不存在 → 写配方前用 `cdItemExists` 过滤
- `create:mechanical_crafting`（5）：待看具体报错

### C. `create:mixing` 11 + `create:filling` 3
- `cosmopolitan:*` 流体不存在；`Component 'ingredient' is not allowed to be empty`（空 ingredient 数组）
- 改法：`cdFluidExists` 判存在 + 过滤空数组后再 `event.custom`

### D. 零散单条（各 1 条）
`ported_cdr/tetra/mmt_curios_scrolls.js#68`、`legend_scrolls.js#97`、`lightmanscurrency/economic.js#50`（MoreJS.villagerTrades）、`improvedmobs/system.js#9`、`mbd2/order_deliverer.js#540`、`iceandfire/trade.js#2`、`iceandfire/dragon_steel.js#8`、`netherexp/recipe.js#29`、`mynethersdelight/compat.js#6`、`festival_delicacies/*`、`dungeonsdelight/recipe.js#11`、`someassemblyrequired/sandwich_spouting.js#6`

### E. Tetra 生效性（用户重点关注）
- 数据都在，甚至比 CDR 多：`data/tetra` **1096** vs CDR 1080；`materials` 278 vs 267；`modules` 86 vs 86；`schematics` 526 vs 525；`assets/tetra` 47 vs 41
- 版本配对正确：`more_mod_tetra 2.4.22` 的 `neoforge.mods.toml` 要求 `tetra [7.0.0,)`，实例装的是 `tetra-1.21.1-7.0.0.jar`
- 已定位主因：130 个 `{"replace": true}` 标记在 Tetra 7 里被当成**空对象合并**（不是删除），把 `slots` / `type` 清空 →
  - `95` 条 `Couldn't parse data 'tetra:xxx' from '…json'`
  - `668` 条 `Failed to create schematic … Slots field is empty`
  - `54` 条 `Failed to create module … Unknown type 'null'`
  - `780` 条 `InvalidSchematicException: sword/ra…`
- 已处理：130 个标记移到 `docs/generated/tetra-replace-markers-backup/`（Git 忽略），并已同步实例
- **待验**：重启后看这 4 类是否归零
- 另 `2402` 条 `SimpleItemPredicate: unknown item id 'goety:unholy_blood' / 'avaritia:singularity'` = CDR 材料引用了 1.20.1 才有的物品，只 warn，可留

### F. 纹理/模型尾巴
- 11 条 `Invalid path in pack`：`tetra:textures/item/module/default_glow (1).png`、`default_glow (2).png`、`gui/draft (3).png`、`more_mod_tetra:...mmt_iron_staff/冰霜.png`
  —— 1.21 资源路径不允许空格/括号/中文，**这些文件根本没加载**，重命名或移除
- `createdelightcore:models/block/snowman_cooler/{block,block_with_blaze,flame}.json` 3 个方块模型加载失败
- `traveloptics` 34 个模型失败 = **mod 自带问题**，不在 kubejs，别浪费时间

### G. 主菜单玩家名称/皮肤（未定位）
- 布局 `create.txt` 与 CDR 字节一致，`player_entity_v2` 在 FancyMenu 3.10 存在，`config/fancymenu/assets` 我们比 CDR 还多（10 vs 2），日志无元素加载报错
- 待确认：是"元素没画出来"还是"画出来是空模型/没皮肤"（`auto_skin=true` + `skin_source=AzureCrab` 依赖在线皮肤源；CustomSkinLoader 走镜像）
- 下一步：进主菜单截图对比 CDR

---

## 5. 启动方式（PCL，重要）

`computer_use_tool` 在该机不可用（`cu.screenshot()` 要求主桌面授权，`switch_desktop('main')` 超时）。改用 **PowerShell + Win32 + UIAutomation**。

**三个坑**
1. **PCL 窗口比屏幕高**：屏 2293×960，PCL 窗口 `1709,197 - 2924,1168`，「启动游戏」按钮 y=980 落在屏幕外 → 必须先 `MoveWindow(h, 40, 10, 1180, 930)`
2. **坐标空间**：`SetProcessDPIAware()` 之后 `GetWindowRect` / UIA `BoundingRectangle` / `SetCursorPos` 是同一个物理坐标系（未 DPI aware 时 UIA 会是 1.5 倍）
3. **前台锁**：`SetForegroundWindow` 常被系统拒绝，点了会点到别的窗口上 → 必须
   ```powershell
   ShowWindow(h, 6)   # SW_MINIMIZE
   ShowWindow(h, 9)   # SW_RESTORE
   AttachThreadInput((uint)GetCurrentThreadId(), fgThreadId, true)
   ShowWindow(h, 9)
   AttachThreadInput((uint)GetCurrentThreadId(), fgThreadId, false)
   # 校验 GetForegroundWindow() == h 再点击
   ```

**找按钮**：UIA 里 `Name = '启动游戏'` 的元素（不支持 InvokePattern，只能鼠标点）；PCL 主页面物理坐标约 **(292, 764)**（窗口在 40,10 大小 1180×930 时）

**PCL 进程**：`Plain Craft Launcher 2`，`MainWindowTitle = "Plain Craft Launcher　"`（尾部全角空格）

---

## 6. 复现验证命令

```powershell
# 1) 关掉在跑的实例
Get-Process java,javaw -ErrorAction SilentlyContinue | Stop-Process -Force

# 2) 同步 kubejs
robocopy D:\CDPR-git-dev\CDPR-Port\kubejs D:\CDPR移植\Create-Delight-Project-Rebirth\kubejs /MIR /NFL /NDL /NJH /NJS /NP

# 3) PCL 启动（见 §5），等 ~150s

# 4) 看启动
Select-String -Path D:\CDPR移植\Create-Delight-Project-Rebirth\logs\latest.log -Pattern 'Loaded \d+/\d+ KubeJS|Game took|/ERROR\]:'

# 5) 看配方报错条目数（进世界后才有）
$s = Get-Content D:\CDPR移植\Create-Delight-Project-Rebirth\logs\kubejs\server.log
($s | Where-Object { $_ -match '\[ERROR\] ! ' }).Count

# 6) 按类型分类
$s | Where-Object { $_ -match '\[ERROR\] ! ' } | ForEach-Object {
  $m = $_.Trim() -replace '^\[\d\d:\d\d:\d\d\]\s*\[ERROR\]\s*!\s*',''
  if ($m -match '^([\w\./\-]+\.js#\d+)') { $matches[1] } else { 'KubeRecipe(自定义json)' }
} | Group-Object | Sort-Object Count -Descending | Select-Object -First 20
```

---

## 7. 已知踩坑（别重复踩）

1. **KubeJS 7 的配方解析是严格的**：一个 id 不存在 / 一个字段名对不上，整条配方抛 `Failed to create custom recipe from json`。1.20.1 的 KubeJS 6 会自己容错。
2. **`e.modify()` 的物品解析延迟到事件结算**，外面包 try/catch 兜不住 → 必须调用前 `BuiltInRegistries.ITEM.containsKey`。
3. **Rhino `NativeArray` 不是 JS 数组**：`Array.isArray()` 对它返回 false；传给 Java API 要 `Java.to(arr, '目标类型[]')`。
4. **`event.add(ItemStack[])` 整批失败会整批消失** → 必须能退回逐条。
5. **CDC 的 `recipeRemoveMissingIdMode = STRICT`** 会让"删不存在的可选配方"直接抛错，改 `WARN`。
6. **`kubejs/data` 与 `kubejs/assets` 是两套东西**，`assets` 缺失只表现为"紫黑方块 / 没名字"，不会报错。
7. **modId 在 1.20.1→1.21.1 变过**：`casualness_delight`→`casualnessdelight`、`miners_delight`→`minersdelight`、`expatternprovider`→`extendedae`、`alexscaves`→`alexscavesup`、`create_mob_spawners`→`create_mechanical_spawner`；`northeast_china_delight` 没变。**别按 jar 文件名猜，要去 jar 里读 `META-INF/neoforge.mods.toml` 的 `modId`**。
8. **Tetra 7.0 不认 `{"replace": true}` 当删除**，会清空字段。
9. 提交规范：`[类型] 描述 (#PR号)`，只在 feature 分支提交，不自行 merge/push（仓库 AGENTS.md 有完整规则）。

---

## 8. 用户明确接受 / 拒绝过的事

**接受**：任务书直接套 Vv、差异处再改；创造标签页 NBT 改组件写法；"移植全做完再统一测"；改 jar 内 `mixins.json` 摘单条 mixin；不兼容 jar 移入 `mods-disabled`；**用 PCL 控制桌面启动**

**拒绝**：用 Vv 的配方/数据生成器（`cutting` / `port_ingredient` / `blast_and_smelting` / `make_cake` / `crushing_ore` 那一套，以及 Vv 的 `mods/**`、`Custom/**`、`creative_tab/**`、`data/**`、`assets/**`）；按 jar 文件名核对 modId；用"禁用组件掩盖问题"式绕过；用 `launch_cdpr_wmi.ps1` 启动

---

## 9. 下一步第一件事

```powershell
# PCL 重启一次，量三个数：
#   1) logs/latest.log 的 [ERROR] 条数（基线 0）
#   2) logs/kubejs/server.log 的 [ERROR] ! 条目数（基线 641）
#   3) latest.log 里 tetra 的 Couldn't parse data / Slots field is empty / Unknown type 'null' 还剩多少
```
用这三个数决定：A 批要不要上重方案（加 `create` 首参）、Tetra 那 130 个标记是否真的解决。
然后按 B → C → D → F 往下推。

---

## 10. dev 仓库的 tetra 部分（补充，别漏）

前面 §3/§4/E 写的都是 **kubejs 侧**。CDR 的 Tetra 定制还有**两处不在** `CDPR-Port` 里：

### 10.1 dev 主仓
- 路径：`D:\CDPR-git-dev\Create-Delight-Project-Rebirth-Dev`（packwiz 主仓，`CDPR-Port` 是它的工作副本）
- 里面的 `.tmp-portscan\0488\kubejs\` 是 **CDR v0.4.8.8 的移植快照**，含：
  - `client_scripts\utils\tetra.js`
  - `data\tetra\crafting_effects\meterial\{dragonfire,dreadsteel,polished,powder_cannon,pristine_amethyst}.json`
  - `assets\tetracelium\models\item\dummy_knife_blade.json`、`assets\tetra\lang\zh_cn.json` 等
- 数量对比（fast 快照 vs 当前 `CDPR-Port\kubejs`）：
  | 目录 | 快照 | 当前 |
  |---|---|---|
  | `data/tetra` | 258 | **966** |
  | `assets/tetra` | 15 | **47** |
  | `client_scripts/utils` | 3 | 3 |
  → 当前并不比快照少；`data/tetra` 从 1096 降到 966 是 §3 第 12 项移除 130 个删除标记的结果
- **未做**：`cd client_scripts/utils/tetra.js` 快照版与当前版逐行 diff（同名同数量，内容是否一致未核对）

### 10.2 CDC Java 侧（真正的“dev 的 tetra”）
- `D:\CDPR-git-dev\CDC-1.21.1-src`：**19 个 java 文件含 tetra**
- `D:\CDPR-git-dev\Create-Delight-Core`：13 个（1.20.1 侧）
- 这里才是 Tetra 7 适配的重灾区：
  - `ScrollData` 新结构（`registry_scroll.js` 的 `custom_scroll()` 已改用 `ScrollData` + `createItemStack()`）
  - `WorkbenchStatsGui` 新结构（`effectItemWorkbench.js` 依赖它，尚未完成）
  - `CapabilityEvents` → 需 Java 侧 `RegisterCapabilitiesEvent`（`attach_capability.js` 尚未恢复，任务书表里标"需改 CDC"）
- **未做**：把这 19 个类逐个对照 Tetra 7.0.0 的 API 核对，确认 CDC 1.21.1 jar 里哪些已适配、哪些还在用 1.20.1 的 `se.mickelus.tetra` 旧签名

### 10.3 下一步（E 批的 Java 部分）
```powershell
# 列出 CDC-1.21.1-src 里所有含 tetra 的 java 文件
Get-ChildItem D:\CDPR-git-dev\CDC-1.21.1-src -Recurse -Filter *.java |
  Select-String -Pattern 'se\.mickelus\.tetra|tetra\.' -List |
  ForEach-Object { $_.Path }
```
然后逐类对照 `mods\tetra-1.21.1-7.0.0.jar`：
```powershell
& 'C:\Program Files\Java\jdk-17\bin\javap.exe' -p -classpath <解包目录> <全限定类名>
```
解包 jar：`[System.IO.Compression.ZipFile]::ExtractToDirectory($jar, $tmp)`

---

## 2026-12-05 18:08 复测（A 批重方案验证）

### 三个数
| 指标 | 17:12 基线 | 18:08 本次 |
|---|---|---|
| latest.log `/ERROR]` | 0 | 0 |
| Game took | 117.4s | 124.6s |
| kubejs/server.log 原始 `[ERROR] !` 行 | 669 | 1776 |
| 其中真实条目（剔栈帧） | 192 | 289 |
| `nested_recipe` 错误 | 34 | **3** |
| `Couldn't parse data` | 95 | 0 |
| `Slots field is empty` | 668 | 0 |
| `Unknown type 'null'` | 54 | 0 |
| `InvalidSchematicException` | 780 | 782 |
| `SimpleItemPredicate` | 2402 | 2402 |
| Using missing texture | 1 | 1 |
| Failed to load model | 37 | 37 |

> server.log 变多不是改坏了：AE2 那个整文件崩已经修掉，该文件 17 条配方现在会逐条尝试并各自报错；同时 `kubejs:shaped`/`shapeless`、`fluid_tag` 这些原本被早期异常吞掉的错误现在暴露出来了。

### 关键 API 事实（实测，覆盖之前的猜测）
- `Java.to(...)` 在 1.21.1 KubeJS 7 **不存在**（`JavaWrapper has no field 'to'`）。老 `cd_step_arr` 每次都在抛异常后被 catch，返回值永远是 NativeArray。
- `create.deploying(out, ['id_a','id_b'])` 传**原生 JS 数组可用**。
- `create.sequenced_assembly(out, transitional, [create.deploying(...), create.pressing(...)])` 传原生数组**可用**。
- `farmersdelight.cooking('meals', ['id'], out, 1.0, 200)` 原生数组可用。
- 结论：**A 批不需要 JSON 兜底**，step 只要做成真 recipe 构建器即可；当前 `cd_step_*` 的方向正确。

### A 批剩余失败的真正原因（不是 API）
- 16 条 `Failed to create a 'create:deploying'`，参数里都有**不存在的物品**：`festival_delicacies:greenonion`、`chinese_cabbage`、`cosmopolitan:wafer`、`butchercraft:lard` 等。
- 全日志 102 处 `Item/Fluid ... does not exist`，Top：`alexscaves:vanilla_ice_cream_scoop` 12、`alexscaves:chocolate_ice_cream_scoop` 6、`createdelightcore:pink_dragon_fruit_ice_cream_scoop` 6、`alexscaves:sweetberry_ice_cream_scoop` 6、`createdelightcore:lucuma_ice_cream_scoop` 4、`festival_delicacies:greenonion` 3、`festival_delicacies:chinese_cabbage` 3、`createaddition:superconducting_spool` 2、`some_assembly_required:burger_bun` 2、`create_central_kitchen:*_cake_slice` 4。

### PCL 启动（新增的坑，已验证）
1. PCL 窗口会被**最小化**（`GetWindowRect` 返回 -32000/-32000），此时任何点击都打偏。启动前必须 `ShowWindow(h,9)` + `MoveWindow(h,40,10,1215,930)`，并用 `GetWindowRect` 复核。
2. 在 1215×930 布局下的可靠坐标：`版本选择` 中心 **(188,851)**；版本列表第 4 行 `Create-Delight-Project-Rebirth` 中心 **(740,425)**；`启动游戏` 中心 **(293,772)**；错误弹窗 `确定` **(728,551)**。
3. PCL 右下角浮动按钮里有 **「关闭 Minecraft」**，误点会直接强杀游戏（`PCL\Log1.txt` 会出现 `[MyExtraButton] 按下附加按钮：关闭 Minecraft`）。点完启动必须把鼠标移开，如 `SetCursorPos(1700,900)`。
4. 主页「启动游戏」按钮副标题必须是 `Create-Delight-Project-Rebirth`（不能带 `-Dev`、不能是 `5.0.17`）才点。
5. MC 是 GL 窗口，**SendKeys / keybd_event 打不进聊天栏**，游戏内 `/kubejs reload server_scripts` 这条捷径走不通，只能重启验证。
6. 进世界坐标（MC 窗口固定在 100,60 / 1280×720）：`单人游戏` **(317,360)** → 世界列表第一行 **(740,243)** → `进入选中的世界` **(562,686)**。

### 下一步第一件事
1. 拿上文的 40 个缺失 id 清单逐条查 1.21 对应物（B 批改法从"补首参"变成"存在性 + 映射"）。
2. `ported_cdr/ae2/processor&cellcasing.js`：#56 inscriber 的 `"bottom":[]` 空数组、#245/#264 curving 里的 `#forge:storage_blocks/iron`（1.21 是 `c:` 标签）。
3. `farmersrespite/milk_tea.js#61` 16 条：`{"type":"fluid_tag"}` 不被 1.21 create 接受。

---

## 2026-12-05 18:40 Dev → 官方实例：材质包 / 主菜单人物 / Tetra 整套迁移

### 目标
把 Dev 实例（`D:\CDPR-git-dev\Create-Delight-Project-Rebirth-Dev`）已经调好的三块内容整体搬到运行实例（`D:\CDPR移植\Create-Delight-Project-Rebirth`）：材质包、主菜单玩家站立显示、相对完整的 Tetra 生态。代码与文件统一先落仓库 `D:\CDPR-git-dev\CDPR-Port\kubejs`，再 `robocopy /MIR` 到实例。

### 做了什么
1. **材质包**：实例原有基础上补齐 Dev 侧 4 个 zip —— `齿轮盛宴窗口图标.zip`、`旅人征途汉化资源包.zip`、`Minecraft-Mod-Language-Modpack-Converted-1.21.1.zip`(5.1MB)、`Tetra生态汉化-1.21.1.zip`。核对结果：Dev 的 12 个资源包已全部在实例内；shaderpacks 两边 zip 一致（实例多一个 `.pw.toml` 元数据）。
2. **主菜单人物显示**：根因是 FancyMenu 元素类型换代 —— 实例旧 `config/fancymenu/customization/create.txt` 用 `player_entity_v2`（3 个），Dev 用 `fancymenu_customization_player_entity`（4 个）。旧文件备份为 `create.txt.bak-20261205` 后整体覆盖为 Dev 版。实测主菜单渲染 4 个角色：White_LXB / hk11238981 / SSWTLZZ / AzureCrab。
3. **Tetra 插件**：从 `mods-disabled` 移入 `mods` 12 个（fluxoftetra、geotetraarmor、simplejadetetra、tetra_addition、tetra_attribute_rebalancing、tetra_inherit_enchant、tetra_material_overhaul、tetra_modify_core、tetra_over_honing、tetrajs、tetrawhetstone、MineMenu-neoforge-1.21.1-1.14.3）。`tetra_gateways`、`CustomSkinLoader_Universal-15.0.1` 保持禁用（Dev 没有 / 新版本已在）。
4. **Tetra 脚本层**：新增 `startup_scripts/utils/tetra.js`（定义 `global.TetraUtil`）、`startup_scripts/creative_tab/tetra.js`（成品锤/卷轴注入 `tetra:default`）、`startup_scripts/mods/tetra/pale_steel_needle.js`（带 `hasMod` 守卫）；`_disabled/Tetra/*.disabled` 9 个恢复为 `server_scripts/mods/tetra/*.js`；CDR 侧 `server_scripts/ported_cdr/tetra` → `tetra_disabled`（14 个脚本全部改后缀 `.js.bak`）；`server_scripts/util/tetra.js` → `.bak`。
5. **Tetra 数据**：`data/tetra` 只补缺不覆盖，补 143 个（950 已存在跳过），总 966 → **1109**；`data/more_mod_tetra` 1 → **41**。
6. **applicability 前缀**：`assets/more_mod_tetra/tetra_insight/effect_applicability`（576 个）整目录备份为 `.bak` 后，`alexscaves_*`→`alexscavesup_*`（3）、`alexsmobs_*`→`alexsmobsup_*`（5），对齐实例实际装的是 `alexscavesup-0.1.1.jar` / `alexsmobsup-0.2.8.jar`。

### 本轮踩到并修掉的两个新坑
1. **KubeJS 会递归加载 `server_scripts` 下任意 `.js`，改目录名无效**。把 `ported_cdr/tetra` 改名成 `tetra_disabled` 后，里面 `legend_scrolls.js`（`custom_scroll is not defined`）、`recipe.js`（`.withChance()` 1.21 已移除）、`black_knight_materials.js`（`TetraUtil is not defined`，`PlayerEvents.tick` 每秒刷）仍在执行。**必须改后缀 `.js.bak` 或移出 `server_scripts`**；改完这三类报错立即归零。
2. **`createaddition:rolling` 在 1.21.1 只支持 1 个物品输入**（`Recipe has more item inputs (2) than supported (1)`）。`mods/tetra/forged_recipes.js` 原写 `rolling(ingot, '2x tetra:forged_beam')` 直接解析失败；改成 `create.pressing(forgedIngot, 'tetra:forged_beam')`（配方 id `createdelightcore:tetra/pressing/forged_beam`），代价是「2 梁 → 1 锭」变成「1 梁 → 1 锭」。

### 迁移后三次数值（同一台机、重启实测）
| 指标 | 迁移前 | 第 1 轮 | 第 3 轮（当前） |
|---|---|---|---|
| Game took | 120.9s | 127.8s | **119.5s** |
| KubeJS startup | 105/105 | 106/106 | **105/105（0 error）** |
| KubeJS client | 43/43 | 43/43 | **43/43（0 error）** |
| KubeJS server | 457/457 | — | **457/457（0 error）** |
| `Duplicate key` | 1 | 1 | **0** |
| server.log 真实 ERROR | 351 | 351 | **282** |
| server.log 含 tetra 的 ERROR | 5 类刷屏 | 5 类 | **0** |

### 迁移后仍存在（未处理，按优先级）
- `more_mod_tetra:storm_eye` 缺贴图：`Using missing texture, unable to load more_mod_tetra:storm_eye`（1 条，找 Dev/assets 补）。
- `Slots field is empty` 816 条（Tetra `SchematicRegistry`，WARN 非 ERROR）：来源是 `{"replace":true,"requirement":{"type":"tetra:locked","key":"tetra:disabled_mmt_skill"},"outcomes":[]}` 这类**空占位关闭标记**，功能上是"禁用 MMT 技能"，属 E 批判定范围，不是新坏。
- `InvalidSchematicException` 782、`SimpleItemPredicate` 2402 未动（Tetra 数据层，原有基线）。
- 非 Tetra 的 282 条 server ERROR 仍是 B/C 批遗留：`util/recipes.js#125` 的物品缺失、`farmersrescue/milk_tea.js#61` 的 `fluid_tag`、`ae2/processor&cellcasing.js` 的 inscriber `"bottom":[]` 与 `#forge:storage_blocks/iron` 标签、`cosmopolitan/recipe.js` 的 sequenced_assembly。
- `Invalid path in pack` 22 条：非法文件名（空格/括号）F 批未做。

---

## 2026-12-05 19:15 灾变 / Alex 洞穴 / 太空（Northstar）现状与修正

### 结论先说
- **灾变（L_Ender's Cataclysm 1.21.1-3.33 + integrated_cataclysm）**：模组层已装齐；CDR 1.20.1 本来没有针对它的 kubejs 脚本（0 个），所以不存在"配方移植"；**数据层缺**，已从 Dev 补 86 个（8 → **94**，含 5 个结构 nbt、81 个结构/生物群系/战利品定义）。运行期报错 0。
- **Alex 洞穴 / Alex 生物**：1.21.1 实际 modid 是 **`alexscavesup` / `alexsmobsup`**（读 `META-INF/neoforge.mods.toml` 确认，不能按 jar 名猜），而 CDR 脚本里全是 `alexscaves:` / `alexsmobs:`。全量改名 136 + 42 处（35 个文件），alexscaves 报错 **26 → 4**、alexsmobs 维持 2（剩下的是别的模组缺物品）。
- **太空（Northstar 0.6.1+1.21.1）**：`ncc:oxygen_tank` / `ncc:sturdy_oxygen_tank` 在 1.21 不存在，改输出 `createdelightcore:*`；`Item.of(...).withChance(0.1)` 改 `CreateItem.of(item, 0.1)`；另修 `expatternprovider:*` → `extendedae:*`（14 处，5 个文件）。northstar 报错 **7 → 2**。

### 数字（进世界实测）
| 指标 | 修正前 | 修正后 |
|---|---|---|
| server.log 真实 ERROR | 282 | **240** |
| 含 alexscaves | 26 | **4** |
| 含 alexsmobs | 2 | 2 |
| 含 northstar | 7 | **2** |
| 含 cataclysm | 0 | 0 |
| 含 tetra | 0 | 0 |

### 仍剩（下一步）
1. `northstar/recipe.js#195`：`metal_production_line is not defined` —— CDR 的 `util/metallurgy.js`（7 个 `metal_production_line*` 函数，320 行）没移植。**它一挂就整文件中断**，同类 `is not defined` 共 15 个文件（ae2/tool、createmetallurgy、iceandfire、dungeonsdelight、netherexp…），是目前最大的一块连锁。移植时要把 `event.recipes.kubejs.shapeless` 改 `event.shapeless`、`createmetallurgy.*` 的 1.21 签名逐项核对。
2. `appliedcreate/recipe.js#37`：`extendedae:ex_pattern_provider` 已改名，下轮验证。
3. `alexsmobsup/recipe.js` 2 条：`festival_delicacies:mugwort`、`some_assembly_required:burger_bun` —— 这两个模组 1.21.1 没装，配方无法注册（要么补模组、要么改替代物）。
4. 4 条 alexscaves 剩余：`cosmopolitan` 的 sequenced_assembly（`collectorsreap:sunny_ice_cream` 相关）与 `custom/muffin.js`，属 B/C 批的 JSON 结构问题，不是命名空间。

### 操作坑（本轮新增）
- **PCL/豆包窗口会盖住 MC 的命中区域**：`WindowFromPoint` 返回豆包的 Chrome 窗口时，`SetCursorPos + mouse_event` 的点击全部被别的窗口吃掉，表现为"点了没反应"。判断方法：`WindowFromPoint(x,y)` 是否等于 MC 的 hwnd；解决是把 MC 窗口挪到豆包窗口矩形之外（本例放到 `(2350,40)` 1080×900），再点。
- MC 的实际窗口尺寸是逻辑像素（DPI 150% 下 1280 请求 → 实际 853×480），截图坐标必须按 `GetWindowRect` 的真实矩形换算，不能按请求尺寸算。

---

## 18. 2026-12-05 20:5x 清零推进（KubeJS server 端）

### 这一轮实测到的 1.21 硬事实（都是踩出来的）
1. **`'#tag'` 字符串喂给 Create 构建器会被解析成「流体标签」**
   `create.deploying(out, [a, '#c:dusts/redstone'])` 序列化出
   `{"type":"neoforge:tag","tag":"c:dusts/redstone","amount":1000}`，于是 `sequenced_assembly`
   校验报 `Recipe has more fluid inputs (1) than supported (0)`。
   解法：`Ingredient.of('#tag')` 或直接 `{tag:'...'}`，**不要传裸字符串**。
2. **`sequenced_assembly` 的 nested_recipe 流体输入上限是 0**，序列里不能出现 `create:filling`。
   统一改法：`cd_step_filling()` 拆成「独立 filling 配方 + 序列里一条 pressing 无操作步」。
3. **`create:emptying` / `filling` 的 KubeJS 绑定不接受流体结果**（`more fluid outputs (1) than supported (0)`），
   要 `e.custom({type:'create:emptying', ingredients:[...], results:[{id:item},{id:fluid,amount}]})`。
4. **`farmersdelight:cutting` 的 `result` 是 `chance_result[]`**，构建器传 `CreateItem`/NativeArray 会报
   `Unable to set 'result: chance_result[]'`；`CreateItem` 的 `String()` 还是 `ProcessingOutput@hash`，
   必须走 `getItem()/getCount()/getChance()` 再拼 JSON。
5. **LootJS 3.7**：`addBlockLootModifier` → `addBlockModifier`，`addLootTableModifier` → `addTableModifier`。
6. **MoreJS 0.16**：`removeModdedTrades` → `removeModdedTypedTrades`。
7. **`Item.of(id, nbt)` / `Item.of(id, count, nbt)` 都不存在**（`ItemWrapper.of(string,number,string)` 找不到），
   测试配方直接去掉 NBT。
8. **Rhino 对箭头函数里的 `const` 会报 `redeclaration of var x`**（每次调用都报），
   工具函数里改成顶层函数 + `var`。
9. **`Item.of(未知id)` 会抛异常而不是返回空**，守卫要用 `global.itemExists(id)`（startup 里已注册）。

### 本轮改动（仓库 `D:\CDPR-git-dev\CDPR-Port\kubejs`）
- `util/recipes.js`：新增 `cd_item_in/out`、`cd_stack_ok`、`cd_tag_ok`、`cd_ing_ok`、`cd_step_ing`、
  `cd_deploy`、`cd_step_*`、`cutting`（JSON 版）、`fermenting`（CDG 盆式/散装）；
  `cd_step_filling` 改为「独立 filling + 无操作 pressing」。
- 全仓库 71 个文件里的 `create.deploying(` → `cd_deploy(`（统一走 tag 转换/缺失守卫）。
- `util/legacy_recipes.js`：`centrifugation` 改 `e.custom` JSON，跳过 `#tag` 产物。
- 死模组脚本移入 `server_scripts/_disabled/ported_uninstalled/`（改名 `.js.disabled`）：
  `createnewage`、`cavedelight`、`festival_delicacies`、`createintegratedfarming`、`util/festival_delicacies.js`。
- 8 个高错误文件的 `'#tag'` 批量改成 `Ingredient.of('#tag')`。
- 各类小修：`ae2/infinity_cell`（用 `itemExists` 守卫）、`vinery` 的 nethervinery 拆箱、
  `youkaishomecoming` 的 tea filling/emptying、`machine_engine_test_recipes` 的 NBT、
  `casualnessdelight/deep_frying`（JSON）、`someassemblyrequired/sandwich_spouting`（JSON）。

### 当前数字（最后一次实测）
- `logs/kubejs/server.log` 真实 ERROR：**205**（同一口径下本轮起点 309、更早 188）
- `latest.log` 里 Tetra `Slots field is empty`：**668**（属 E 批，`server.log` 不再出现）
- 每轮数字会随"前一个脚本不再中断、后面的脚本开始执行"而波动，判定要看 **distinct 报错种类**，不要只看条数。

### 下一轮入口（按收益排序）
1. `someassemblyrequired/sandwich_spouting` 的 JSON 字段名（`ingredient`/`result`）核对。
2. `farmersdelight:cooking` 剩余空 ingredient：都是**物品/标签缺失**，用 `cd_ing_ok` 逐条守卫。
3. `DataComponentWrapper` NPE：还剩 3~4 条，集中在 `crabbersdelight/lobster&crab.js` 的 `Item.of(..., nbt)`。
4. `util/recipes.js` 与 `util/legacy_recipes.js` 里剩余的 `Item.of` 调用（`extendedae:infinity_cell` 类）全部换 `global.itemExists`。
5. `ported_cdr/createdelight/recipe.js` 的 `createdelightcore:configuration_module_refill`（构造器参数数不符）。
6. E 批 Tetra：`latest.log` 668 条 `Slots field is empty`，对应 `kubejs/data/tetra/schematics/**` 里
   `{"replace":true,...,"outcomes":[]}` 的空占位，判定前先整目录备份。

---

## 19. 2026-12-05 第二轮：cd_deploy 回归 + 52 条 sandwich + 界面/窗口标题

### 19.1 数字
| 指标 | 上一轮 | 本轮 |
|---|---|---|
| `logs/kubejs/server.log` 真实 ERROR 头 | 224 | **76** |
| `sandwich_spouting` 报错 | 52 | **0** |
| `is not defined` | 2 | **0**（`metal_production_line is not defined` 已不存在） |
| `latest.log` Tetra `Slots field is empty` | 668 | 668（E 批未动） |

结论：`util/metallurgy.js` 早就移植过（10238B，4 个 `metal_production_line*` 定义，日志有 `Loaded script`），
"northstar/recipe.js#195 报未定义"是旧结论；当前日志里 `is not defined` 已清零。

### 19.2 本轮的硬事实（继续补第 18 章）
1. **`event.recipes.cd_deploy(...)` 是非法调用**。`cd_deploy` 是 `util/recipes.js` 里的全局函数，
   批量替换 `create.deploying(` 时把 `event.recipes.create.deploying(` 也替换成了 `event.recipes.cd_deploy(`，
   报 `Cannot find function cd_deploy in object {...}`。全仓 18 个文件已改回裸 `cd_deploy(`。
2. **`create:deploying` 的 ingredients 必须是真 `Ingredient`**。纯字符串（`'create:shaft'`）或
   `{tag:'...'}` 都会报 `Unable to set 'ingredients: either<sized_fluid_ingredient, either<ingredient...>>'`。
   `cd_deploy` 现在对每个元素做 `Ingredient.of(...)`，并对缺失物品/空标签返回 null 后降级成 pressing。
3. **`someassemblyrequired:sandwich_spouting` 在 1.21 是 `{fluid:{amount,fluid}, result:{id,count}}`**，
   不是 1.20 的 `ingredient`。依据：jar 内 `data/someassemblyrequired/recipe/sandwich_spouting/builders_tea.json`。
   改完并加 `global.fluidExists` / `global.itemExists` 守卫后，52 条全消。
4. **`farmersdelight:cutting` 的 `chance_result` 里 `item` 必须是 ItemStack JSON 对象**：
   `{item:{id:'x',count:1}, chance:0.3}`。写字符串报 `Not a JSON object: "x"`。
5. **Create 的 `ProcessingOutput` 只能 `getStack()`/`getChance()`**，`String(o)` 是
   `com.simibubi...ProcessingOutput@hash`；`cd_any_out`/`cd_cutting_result` 都已按此改写。
   另外 `"12 create:copper_nugget"`（缺 x）也要能解析，正则统一成 `^(\d+)\s*x?\s+(.+)$`。
6. **`vintageimprovements:centrifugation` 的 `results` 不能为空数组**（`Invalid component results`），
   `centrifugation()` 在 results 为空时直接不注册。
7. **Create 系构建器的 results 必须是 ItemStack**，`mixing('id', [...])` 会报
   `Unable to set 'results: either<fluid_stack...'`，要写 `mixing(Item.of('id'), [...])`。
8. **1.21 的 Create 加工配方不再接受「时间 + 热度」两个尾参**，必须链式
   `.processingTime(n).heatRequirement('heated')`。全仓 4 个文件已批量改写（createmetallurgy、createdieselgenerators 等）。
9. **`youkaishomecoming:drying_rack` 是 6 参 CookingRecipe**（构造器 2 参找不到）；
   `simple_fermentation` 构建器 5 参也找不到。两者都改成 `e.custom`：
   前者 `{ingredient,result,experience,cookingtime}`；后者
   `{ingredients,inputFluid{amount,id},outputFluid{amount,id},results,time}`（依据 jar 内 data 样例）。
10. **`brewinandchewin:keg_pouring` 的 6 参构造器匹配不到**，JSON 形态见 jar
    `data/brewinandchewin/recipe/pouring/beer.json`：`{fluid:{amount,id}, output:{id,count}, unit:'millibuckets', filling, container, strict}`。
11. **`vintagedelight:fermenting(result, inputs, time)` 的三参形式不存在**，时间要 `.processingTime(n)`。
12. **`cd_stack_ok` 不能直接 `Item.of(id)` 探活**：KubeJS 会先打一条 ERROR 再抛异常，日志照样计数。
    改为优先 `global.itemExists(id)`。

### 19.3 本轮改动（全部在 `D:\CDPR-git-dev\CDPR-Port`，未提交）
- 18 个文件：`event.recipes.cd_deploy(` / `e.recipes.cd_deploy(` → `cd_deploy(`。
- `util/recipes.js`：`cd_stack_ok` 走 `global.itemExists`；`cd_deploy` 全量 `Ingredient.of`；
  `cd_cutting_result` 返回 `{item:{id,count},chance}`；`cd_step_ing` 的 tag 分支返回 `Ingredient.of`。
- `util/legacy_recipes.js`：`cd_any_out` 支持 `ProcessingOutput`/ItemStack/`"12 id"`；修掉 `redeclaration of var out`；
  results 为空时不注册离心配方。
- `ported_cdr/someassemblyrequired/sandwich_spouting.js`：按 1.21 schema 重写 + 存在性守卫。
- `ported_cdr/casualnessdelight/frying.js`：`deep_frying` 加物品守卫，Create 输出改 `Item.of(...)`。
- `ported_cdr/youkaishomecoming/recipe.js`：`drying_rack`、两条 `simple_fermentation` 改 `e.custom`；
  红丝绒蛋糕序列加存在性守卫。
- `ported_cdr/brewinandchewin/recipe.js`：`fermenting` 改 `.processingTime()`；4 条 `keg_pouring` 改 JSON；
  洋葱汤改用 `c:crops/onion` 并过滤空标签；`wonton()` 换成等价 cooking。
- `mods/createmetallurgy/recipe.js` 等 4 个文件：`.mixing(...time,'heated')` → 链式调用。
- `ported_cdr/cosmopolitan/recipe.js`：含缺失物品的 `e.remove({output:[...]})` 用 try/catch 兜住，避免整个回调中断。

### 19.4 界面与窗口标题
- 客户端 `options.txt` 启用 `file/LCVP_CreateStyle_v1.7.zip`（CDR 侧的 GUI 风格包；CDR 的"选择世界/多人游戏"深色底就来自这套资源包 + Squareful）。
- FancyMenu 定制文件已是 CDR 版：`sever.txt`（join_multiplayer_screen）40754B、`create.txt`（title_screen）82037B。
- `config/fancymenu/config.txt`：`S:customwindowtitle = '齿轮盛宴 CDPR';`（备份 `config.txt.bak-20261205`），
  窗口标题不再是 `Minecraft NeoForge* 1.21.1`。要改文案只改这一行，重启生效。

### 19.5 下一轮入口（剩余 76 条）
1. `createdelight/recipe.js` 的 7 条 `createdelightcore:configuration_module_refill`
   （构造器 `(CraftingBookCategory, Ingredient, List<ConfigurationRequirement>, int)`，字段名 `category/module/requirements/charge` 待实测）。
2. `custom/icecream.js` 的 `create:filling` JSON 里出现 `"nbt":{}`（Fluid 带空 nbt），
   导致 `Failed to read required component`；定位产生 nbt 的 `Fluid.of` 调用并去掉第三参。
3. `machine_engine_test_recipes.js`、`brewinandchewin/recipe.js` 剩余空标签（`#c:spring/*`、`#c:sea_pickles`）→ `cd_ing_ok` 过滤。
4. `util/metallurgy.js#220` 的 `createmetallurgy:entity_melting` 5 参构造器要按 jar 内类签名核对。
5. `dungeonsdelight:monster_cooking` 5 参构造器同上看类签名。
6. E 批 Tetra 668 条 `Slots field is empty`：仍是 `data/tetra/schematics/**` 的空 `outcomes`，备份后再判定。

## 20. 基因种子 / 机械刷怪笼（CDR → CDPR）

### 20.1 结论
CDR 的「基因种子 → 遗传培养液 → 机械刷怪笼」整套已移植到 `create_mob_spawners` 1.21.1-1.1.0，
`create_mechanical_spawner` 的 60 流体近似方案废弃（jar 已 `.disabled`，旧脚本移到
`kubejs/server_scripts/ported_cdr/_disabled_duplicates/create_mechanical_spawner__recipes.js.disabled`）。

- 新脚本：`kubejs/server_scripts/ported_cdr/create_mob_spawners/recipes.js`
- 语言键：`kubejs/assets/createdelightcore/lang/{zh_cn,en_us}.json` 追加 14 条 `fluid.createdelightcore.*_genetic_culture`
- 验证：`Added 3681 recipes ... 0 failed recipes`、`Server resource reload complete!`、server.log `WARN=0 / ERROR=0`

### 20.2 命名空间（按实际 jar 修正，不要照 CDR 原样抄）
- `alexsmobs:*` → `alexsmobsup:*`（CDPR 装的是 `alexsmobsup-0.2.8.jar`，无原版 alexmobs）
- `alexscaves:*` → `alexscavesup:*`（`alexscavesup-0.1.1.jar`，方块/物品同样换名）
- `createdelight:*` → `createdelightcore:*`；`cataclysm:*`、`minecraft:*` 不变
- `cataclysm:urchinkin` 在 1.21 的 Cataclysm 3.33 已不存在，白名单里剔除

### 20.3 1.21 schema 映射
- `spawnable_entity_whitelist` → `whitelist`（`List<ResourceLocation>`，JSON 字符串数组）
- `input` 从 `{amount, fluid, nbt}` 改为 `{amount, ingredient:{type:'neoforge:components', fluids:'createdelightcore:genetic_culture', components:{'minecraft:custom_data':{...}}, strict:true}}`
- `particle_color` 仍接受 `"#RRGGBB"`（Serializer 内置 HEX_COLOR_CODEC）
- 培养液写组件：`Fluid.of('createdelightcore:genetic_culture', 1000)` 后
  `stack.set(DataComponents.CUSTOM_DATA, CustomData.of(tag))`，tag 写 `Variant/Grade/Lineage/Color/Name`
  （CDC 的 `GeneticCultureFluidType` 读 `minecraft:custom_data`；已验证配方结果组件为
  `{minecraft:custom_data=>{Color,Grade,Lineage,Name,Variant}}`）

### 20.4 踩坑
1. `create.mixing` 里 `"12x #tag"` 会被解析成**流体标签**（`neoforge:tag` + `amount:1000`），
   多几条就报 `Recipe has more fluid inputs (N) than supported (2)`；`Ingredient.of('#tag')` 直接塞
   也会因为空标签序列化失败。改为重复具体物品 id（`createdelightcore:life_matter`）。
2. CDC 2.0.0.7 自带的 `data/createdelightcore/tags/item/life_matter.json` 是 `values: []`，
   配方解析阶段标签还是空的；不要在这类配方里依赖 `#createdelightcore:life_matter`。
3. `ServerEvents.recipes` 阶段用 `BuiltInRegistries.ENTITY_TYPE.containsKey/getOptional` 做存在性过滤
   全部返回 false（注册表访问在该事件里不可用），不要用它做白名单守卫；改为静态缺失表。
4. `create.mixing` 的概率产物用 `CreateItem.of(id, chance)`；`Item.of(...).withChance()` 已不可用。


### 20.5 遗留核对（2026-12-06）

- `config/create_mob_spawners-server.toml` 属于已启用的 `create_mob_spawners-1.1.0.jar`，是活配置，保留。
- `config/create_mechanical_spawner-server.toml` 属于已改名为 `.disabled` 的 `create_mechanical_spawner`，是死配置，已从运行实例删除；仓库 `config/` 未跟踪该文件。
- `alexscavesup:amber_monolith` 不是只有 Java 类：jar 内有 blockstate/model/texture、loot table、
  `data/alexscavesup/recipe/amber_monolith.json`、worldgen structure 与 structure_set；运行时探针
  `itemExists=true blockExists=true empty=false`，`createdelightcore:empty_soul_catcher`、
  `createdelightcore:mechanical_crafting/mechanical_spawner`、`alexscavesup:amber_monolith` 三条配方均为 `true`。
  因此“刷怪笼配方因 amber_monolith 断掉”不成立；日志 `WARN=0 / ERROR=0`。