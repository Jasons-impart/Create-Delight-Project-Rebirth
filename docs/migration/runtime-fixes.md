# CDPR 启动崩溃收敛记录

> 更新时间：2026-12-05 01:30
> 实例：`D:\CDPR移植\Create-Delight-Project-Rebirth`（MC 1.21.1 / NeoForge 21.1.251）
> 当前状态：**客户端稳定启动，无崩溃，KubeJS startup 31/31 + client 43/43 全 0 错误，401 个 mod，启动耗时 174s**

## 一、崩溃链（按出现顺序）

| # | 崩溃点 | 表现 | 根因 | 处置 |
|---|--------|------|------|------|
| 1 | `MineMenu 1.14.2` `RadialMenu.tickTimer` | `Cannot get config value before config is loaded` | 旧版 MineMenu 与 1.21.1 配置系统不兼容 | 移出 `mods-disabled` |
| 2 | `tetrawear` `ArmorStandRendererMixin` | `Failed to create model for minecraft:armor_stand` / `No model for layer tetrawear:item/armor#main` | jar 内缺 armor 模型，mixin 在 `EntityRenderers` 初始化时 bake 该 layer | 用 `F:\dist\tetrawear-1.21-1.21.1-1.0.0.jar`（用户修复版）覆盖 |
| 3 | `watut` `client.GameRendererReloadShaders` | `Invalid shaders/core/particle.json: File not found`（与 Iris 冲突） | watchut 1.2.7 的 shader 重载 hook 与 Iris 1.8.14 冲突 | 从 `watut.mixins.json` 移除 `client.GameRendererReloadShaders` 条目（其余 8 个 client mixin 保留） |
| 4 | `Sodium` `ConfigManager.registerConfigs` | `Sodium's config could not be found` | **不是 Sodium 自身问题**，是 mod 构造阶段 3 个错误的连锁反应 | 见 #5、#6 |
| 5 | `create`（Create 本体）构造失败 | `MixinPreProcessorException: Attach error for powerfuljs.mixins.json:create.SpoutMixin` | **PowerfulJS 2.4.0（1.20.1 版）** 的 Spout mixin 无法注入 Create 6.0.10 | 移出 `PowerfulJS-2.4.0.jar`（Vv 里本就没有此 mod） |
| 6 | `steam_letters` 构造失败 | `MixinTransformerError` at `SlBlockEntities.<clinit>` | 同上，powerfuljs 连锁 | 同上 |
| 7 | `tacz` `RegisterGuiLayersEvent` | `Loading errors encountered: tacz ... MixinTransformerError` | TaCZ 1.1.8 的 GUI layer 注册 mixin 在此环境崩 | 移出 3 个 tacz jar（按用户口径「TAC 只保留 item 注册」） |
| 8 | `jeitetra` 加入后静默秒退 | 日志停在 `Launching target forgeclient`，无 crash report、无 hs_err | 它要求 `aci>=1.5.0`、`ali>=2.5.0`，实例是 1.2.0 / 2.2.0 | 从 Vv 升级 **AdvancedCoreInfo 1.5.0 + AdvancedLootInfo 2.5.0**，jeitetra 加回正常 |

## 二、关键判读经验

1. **`Sodium's config could not be found` 是假线索**。Sodium 会打印 "the game is in a broken state most likely caused by an earlier error from another mod"，此时应往上找 `Failed to wait for future Mod Construction, N errors found` 和 `Failed to create mod instance. ModID: xxx`，而不是调 Sodium 配置。
2. **`Something has gone horribly wrong in mod loading`** 也只是被连累，不是根因。
3. **静默秒退（日志停在 `Launching target forgeclient`，无 crash report）** = 新增 jar 触发的早期致命错误，用二分法移出新增 jar 定位。
4. `MixinPreProcessorException: Attach error for <mod>.mixins.json:<mixin> from mod <mod>` 明确指出是哪个 mod 的哪个 mixin 注入失败，是最高价值的线索。
5. 改 jar 内 `*.mixins.json` 是精准修复手段：保留 mod 功能，只摘掉出问题的单个 mixin（watut 已验证有效）。

## 三、当前隔离清单（`mods-disabled\`）

| jar | 原因 | 可恢复性 |
|-----|------|----------|
| `tacz-neoforge-1.21.1-1.1.8-hotfix-r6.jar` | GUI layer mixin 崩 | 需更新版本或深修 mixin |
| `taczaddon-1.2.0-hotfix-neoforge-1.21.1.jar` | 依赖 tacz | 随 tacz |
| `taczjs-neoforge-1.5.0-mc1.21.1.jar` | 依赖 tacz | 随 tacz |
| `PowerfulJS-2.4.0.jar` | Create Spout mixin 崩，Vv 无此 mod | 不建议恢复（1.20.1 版） |
| `sodiumextras-neoforge-1.0.8-1.21.1.jar` | mixin 目标 `SodiumGameOptionPages` 在 Sodium 0.8.13 已不存在 | 待 Sodium 适配版 |
| `reeses-sodium-options-neoforge-2.2.4+mc1.21.1.jar` | 同上体系 | 待验证 |
| `sodium-extra-neoforge-0.9.5+mc1.21.1.jar` | Vv 有，但当前组合下未验证 | 可回测 |
| `jeitetra-1.21-1.21.1-6.9.0-1.2.2.1.jar` | 加入后静默秒退（4 个新 jar 之一） | 需二分定位 |
| `tetra_gateways-1.21-1.21.1-6.9.0-1.0.0.jar` | 同上 | 需二分定位 |
| `bais-treasure-box-1.21-1.0.0.jar` | 同上 | 需二分定位 |
| `extraholopage-1.21-1.21.1-6.9.0-1.2.13.jar` | 同上 | 需二分定位 |
| `MineMenu-neoforge-1.21.1-1.14.3.jar` | 配置未加载崩溃 | 待上游 |
| `integrated_cataclysm` / `Design-n-Decor` 等早期项 | 见历史记录 | — |

## 四、仍存在的非致命问题

1. **GuideME 图标大量 ERROR**：`Couldn't find icon expatternprovider:xxx`，CDR 指南书页面用了旧命名空间 `expatternprovider`，1.21.1 实际 modId 是 `extendedae`。属于 assets NS 映射遗漏，需批量替换 md 文件里的 icon 引用。
2. **blockstate 缺模型 WARN**：`everyxhotpot:hotpot_test_bench`、`struts:girder_strut_structure`、`createdelightcore:sprinkler|dryer|smart_humidity_regulator|order_board|supply_commission_table` 等，模型未随 assets 移植完整。
3. **Flywheel 后端回退**：`fell back from 'irisflw:iris_instancing' to 'flywheel:indirect'`（未启用光影时的正常回退）。
4. 启动耗时 156s（398 mod，i9-13900H / 16GB，`-Xms2G -Xmx8G`）。

## 五、启动方式

```powershell
pwsh -NoProfile -File D:\CDPR-git-dev\Create-Delight-Project-Rebirth-Dev\scripts\launch_cdpr_wmi.ps1
```

- WMI 投递，进程脱离当前 shell 作业对象，工具调用结束不会杀游戏
- 启动前自动删 `latest.log`
- 内存参数：`-Xms2G -Xmx8G`（16GB 机器，原先 5G/10G 会因可用内存不足导致 JVM 起不来）
- 判读指标：`Loaded N/N KubeJS startup|client|server scripts ... with X errors`、`Failed to create mod instance`、`Failed to wait for future Mod Construction`、`Game took N seconds to start`

## 六、mods 现状

- `mods\`：398 jar
- tetra 生态 24 个组件全部就位（`F:\dist` 全量覆盖，含 tetrawear 修复版、geotetraarmor 修复版）
- 已从 `F:\dist` 补齐：`bais-treasure-box`、`extraholopage`、`jeitetra`、`tetra_gateways`（后 4 个因秒退暂隔离）
