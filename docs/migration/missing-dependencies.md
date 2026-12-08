# CDPR 缺失模组清单（2026-12-08 复核）

> 目标：MC 1.21.1 / NeoForge 21.1.251。已按「Vv 优先复用」处理，下表只列**仍然缺、且需要外部 jar** 的模组。

## 零、当前口径（2026-12-04 确认）

- **没有 1.21.1 对应版本的模组，直接空着，不找替代品、不硬塞旧版。**下文「仍缺」清单保留仅作记录，不再要求补齐。
- **Tetra 生态以 `F:\tetra-ecosystem` 为准**：该目录里与整合包同名的 23 个组件已全部同步为修复版（`more_mod_tetra` 恢复 IronUtil/WardenKiller 等内容、`tetracompat` 恢复 MixinPlugin、`art_of_forging` 补回 35 个 zh_cn 键）。
- `F:\tetra-ecosystem` 中整合包原本**没有**的 6 个组件（`extraholopage`、`jeitetra`、`morerequirement`、`tetra_gateways`、`universalscroll`、`vvaddon`）已移出到 `mods-disabled\tetra-extra\`，不入包。

## 一、已挂仓库（描述符 + Release 直链）

> 2026-12-08 复核：Tetra 生态 20 个组件在 `mods/common/` 已有 `.pw.toml`，指向 `CatMiMiWYK/CDPR-External-Mods` 的 Release 直链；`mutil`、`createdelightcore`、`vintage-delight`、`collectors-reap`、`silents-delight` 同样有描述符。下表里的 `art_of_forging` 仍只有 Vv 的 jar，仓库里没有描述符。

| 模组 | 命名空间 | 来源 jar |
|------|----------|----------|
| Tetra 本体 | `tetra` | tetra-1.21.1-7.0.0.jar |
| More Mod Tetra | `more_mod_tetra` | more_mod_tetra-1.21-1.21.1-2.4.22.jar |
| Tetracelium | `tetracelium` | tetracelium-1.21-1.21.1-1.3.1.jar |
| Tetra 附属 17 个 | tetrajs / tetrawear / tetracompat / tetra_addition / tetra_insight / tetra_view / tetra_modify_core / tetra_material_overhaul / tetra_over_honing / tetra_inherit_enchant / tetra_attribute_rebalancing / tetra_data_kubejs / tetrawhetstone / fluxoftetra / geotetraarmor / simplejadetetra / art_of_forging | 同目录同名 jar |
| Cave's Delight | `cavedelight` | cavesdelight-1.3.1-neoforge-1.21.1.jar |
| Festive Delight | `festival_delicacies` | festive_delight-2.0.0-neoforge-1.21.1.jar |
| Design n' Decor | `dndecor` | Design-n-Decor-1.21.1-2.2b.jar |
| Sequenced Pattern Provider | `sequenced_pattern_provider` | sequenced_pattern_provider-1.21.1-0.3.2.jar |
| Integrated Cataclysm | `cataclysm` | integrated_cataclysm-1.0.6+1.21.1-neoforge.jar |
| Create Solar | `createsolar` | createsolar-1.2.7.jar |
| ExtendedAE Plus | `extendedae_plus` | extendedae_plus-1.6.4.1.jar |
| Cosmopolitan | `cosmopolitan` | 包内已有 1.5.6 |
| Create: New Age | `create_new_age` | 包内已有 1.2.0 |
| Vinery | `vinery` | 已升级 1.5.4 → 1.5.6 |

> `create_mechanical_spawner` 命名空间已存在（jar 内 ns 为 `create_mechanical_spawner`），只需脚本层把 `createmechanicalspawner:` 改写过去，**不需要额外模组**。

## 二、仍缺、需要你提供 jar（16 个，2026-12-08 复核仍无描述符）

按 CDR 脚本引用次数排序：

| # | 模组（命名空间） | 引用次数 | 说明 |
|---|------------------|----------|------|
| 1 | `applied_armorer` | 115 | Applied Armorer |
| 2 | `blackknightarmor` | 87 | 黑骑士盔甲 |
| 3 | `northeastchinadelight` | 83 | 东北乐事 |
| 4 | `kinetic_pixel` | 76 | Kinetic Pixel |
| 5 | `oceanic_delight` | 55 | 海洋乐事 |
| 6 | `create_armorer` | 37 | Create Armorer |
| 7 | `dreadsteel` | 35 | Dreadsteel |
| 8 | `steam_letters` | 30 | Steam Letters |
| 9 | `frycooks_delight` | 28 | Frycook's Delight |
| 10 | `create_oppenheimered` | 20 | Create: Oppenheimered |
| 11 | `railways` | 2 | Create: Steam 'n' Rails |
| 12 | `fluid_transporter` | 2 | Fluid Transporter |
| 13 | `design_decor` | 2 | 旧版 Design n' Decor（命名空间为 design_decor；Vv 那份是 dndecor，不能替代） |
| 14 | `everyxhotpot` | 2 | Everyx Hotpot |
| 15 | `alloyed` | 2 | Create: Alloyed |
| 16 | `cobblefordays` | 1 | Cobble For Days |

## 三、自家 mod / 假命名空间（不用找，脚本层处理）

这些命名空间对应 CDR 自制内容或已并入 CDC，脚本里做存在性守卫即可：

`createdelight_armorer`、`createdelight_sa`、`createdelight_connected`、`createdelightoreexcavation`、`createdelightdeco`、`craete_sa`、`quality_food_fluids`、`vvaddon`、`meng`、`amfd`、`ncc`、`yi`、`conditional`

另有 CDC 的 1398 个物品缺口，等你移植后的 CDC jar 提供。

## 四、当前实例状态备注

- 已禁用（避免启动崩溃）：`drippyloadingscreen-earlywindow`（早期窗口类缺失）、`CustomSkinLoader_Universal`（`IFakeIResourceManager$V1` 类缺失）、`fancymenu 3.9.12`（已升级到 3.10.0）、`tetratic_combat_expanded`（要求 bettercombat 2.0.4~2.1.0，包内是 2.4.0）。
- `mutil` 已从 6.3.1 升到 7.0.0（Tetra 7.0.0 硬性要求）。
- `FarmersDelight` 已从 1.3.2 升到 1.3.4（cosmopolitan 要求）。

## 五、命名空间可用性复核（2026-12-08）

对 35 个 CDR 命名空间重新核对「Modrinth 有没有 1.21.1 发行版」与「仓库里有没有描述符」：

- **有 1.21.1 发行版（17 个）**：`alexscaves`、`alexsmobs`、`cavedelight`、`attributeslib`、`irons_spellbooks`、`alexcaves_delight`、`feywild`、`immersiveengineering`、`design_decor`、`bits_n_bobs`、`butcher`、`kaleidoscope_cookery`、`upgrade_aquatic`、`atmospheric`、`lychee`、`seasonals`、`cataclysm`
- **无 1.21.1 发行版（18 个）**：`festival_delicacies`、`applied_armorer`、`blackknightarmor`、`oceanic_delight`、`kinetic_pixel`、`dreadsteel`、`create_armorer`、`frycooks_delight`、`create_oppenheimered`、`iafdragonfix`、`endergetic`、`quality_food_fluids`、`fluid_transporter`、`bakery`、`eeeabsmobs`、`cobblefordays`、`fallen_gems_affixes`、`vvaddon`
- **已在仓库有描述符：0 个**（35 个都没有 `.pw.toml`）

结论：这 35 个本轮状态没有变化，仍按「有版本的等挂载、没版本的按既定口径空着」处理。本轮真正新增挂到仓库的是 25 个描述符：Tetra 生态 20 个 + `createdelightcore`、`mutil`、`vintage-delight`、`collectors-reap`、`silents-delight`。
