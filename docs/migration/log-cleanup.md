# 启动日志清理记录（1.21.1 / NeoForge 21.1.251）

目标：`logs/latest.log` 中不出现与整合包配置相关的 ERROR / 解析失败 / 掉落表缺失。
以下全部为实测数据，验证实例 `D:\CDPR移植\Create-Delight-Project-Rebirth`。

## 结果对比

| 指标 | 修复前 | 修复后 |
|------|--------|--------|
| `Failed to parse recipe` | 195 | **0** |
| `Unknown registry key`（掉落表） | 533 | **0** |
| `[ERROR]` / `[FATAL]` | 有 | **0** |
| `Game crashed` | 曾出现 | **0** |
| KubeJS startup | 29/29，1 warning | 29/29，**0 errors 0 warnings** |
| KubeJS client | 2/2，4 warnings | 1/1，**0 errors 0 warnings** |
| KubeJS server | 261/261 | 261/261，**0 errors 0 warnings** |

## 四类根因与修法

### 1. Create 系配方字段是 1.20 写法（195 → 0）

mod 自带配方用了旧字段，1.21.1 的 codec 不认，KubeJS 解析失败后回落原版同样失败，**配方实际失效**。

- `{"amount": 250, "fluid": "x:y"}` → `{"type": "neoforge:single", "amount": 250, "fluid": "x:y"}`
- `{"amount": 250, "fluid_tag": "c:y"}` → `{"type": "neoforge:tag", "amount": 250, "tag": "c:y"}`
- `"tag": "forge:xxx"` → `"tag": "c:xxx"`（1.21 起 Forge 标签体系统一为 `c:`）
- 删除已废弃的空 `"nbt": {}`
- 剔除数组里的空元素 `[]`（brewinandchewin 数据里多写）
- 文件带 UTF-8 BOM 的按 `utf-8-sig` 解析（vintageimprovements）

修复文件写入 `kubejs/data/<ns>/recipe/<path>.json`，通过数据包覆盖原 mod 文件。

**剩余 49 个 mod 自带空 `results` / `ingredients` 的配方**（数据本身无效）无法改字段修复，
注入 `"neoforge:conditions": [{"type": "neoforge:false"}]` 让它在解析前被跳过 —— 日志归零，
且这些配方原本就不生效，无功能损失。

### 2. Tetra replacement 让整个数据包加载失败

`more_mod_tetra` / `tetracelium` 的 `data/tetra/replacements/**` 条目引用了未安装 mod
（goety / twilightforest / botania / naturesaura / irons_spellbooks）或已改名的物品
（`immersiveengineering:sword_steel`，IE 本体未装）。Tetra 的 replacement 加载器不评估
`conditions`，直接抛 `Failed to get element`，导致 **`Failed to load level data or datapacks`，
世界进不去**。

修法：剔除此类条目，覆盖写回 14 个文件。

### 3. 掉落表引用不存在的物品（533 → 0）

- `Design-n-Decor` 的 `dndecor` 命名空间 256 条 → 该 mod 已移出 `mods/`
- `railways` 267 条（twilightforest / byg 等兼容轨道，前置未装）
- `create_integrated_farming` 10 条、`tetracompat` 1 条

修法：把日志实证命中的 278 个掉落表覆盖为 `{"type": "minecraft:block", "pools": []}`。

### 4. KubeJS 2101.7 API 与 CDR 脚本差异

- `FoodBuilder.hunger(n)` 已不存在 → 全部改为 `nutrition(n)`
- `TaCZStartupEvents` 在 CDPR 没有该扩展点 → 加存在性判断，整段静默跳过
- CDR 的 `pack_integrity_check.js` 在 CDPR 恒报「模组清单不一致」→ 删除

## 遗留（非整合包配置问题）

| 项 | 说明 | 处理建议 |
|----|------|----------|
| `tacz/ScriptLoader: Failed to read script file: tacz:*_state_machine` | TaCZ 枪包资源包里缺这些脚本文件，属内容包缺失 | 需要完整的 TaCZ 枪包 zip |
| `tacz.refmap.json could not be read` | TaCZ 打包未带 refmap，仅开发环境提示 | 上游问题，可忽略 |
| `ShoulderSurfing: Plugin for tacz is loaded in legacy mode` | 兼容层提示 | 上游问题，可忽略 |
| 龙血熔炼 3 条配方被禁用 | `createmetallurgy:entity_melting` 在 1.21.1 要求 `ingredients` 非空，CDR 原数据是空数组 | 需给龙血熔炼补一个消耗项，或等 mod 放宽校验 |

## 复现脚本

均在 `D:\CDPR-git-dev\Create-Delight-Project-Rebirth-Dev\scripts`：

| 脚本 | 作用 |
|------|------|
| `fix_recipe_schema.py` | 按日志失败 id 从 jar 提取并改写配方字段，`--apply` 写入覆盖 |
| `gen_false_condition.py` | 给无法修复的无效配方注入 `neoforge:false` |
| `fix_tetra_replacements2.py` | 剔除引用未装 mod / 不存在物品的 Tetra replacement |
| `fix_loot_tables.py` | 把缺失物品的掉落表覆盖为空表 |
| `launch_cdpr_wmi.ps1` | WMI 直接投递 java 启动，`-Xms5G -Xmx10G` |
