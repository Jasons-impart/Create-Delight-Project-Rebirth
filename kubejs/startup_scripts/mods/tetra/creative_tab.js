// 移植自 CDR（1.20.1）的 startup_scripts/creative_tab/tetra.js，适配 Tetra 7.0 / 1.21.1：
//   - 模块数据改存到 minecraft:custom_data（Tetra 7 通过 ItemStackTagHelper 读写自定义数据）
//   - 去除 1.20.1 的 Damage / HideFlags 旧 NBT 字段（1.21.1 已改为数据组件）
//   - 卷轴改用 tetra:scroll_data 组件；mmt_curios 原理图命名空间对齐本包的 createdelightcore
//   - 终结龙锭锤依赖 data/tetra/materials/metal/end_dragon_ingot.json 与 basic_hammer 模块同名变体
// 注意：KubeJS 7（Rhino）不允许在顶层 if 块内声明 const/let，这里统一用顶层函数
// Tetra 7 的模块键与 1.20.1 一致：槽位 / 模块键_material
function cdTetraHammer(identifier, headMaterial, handleMaterial) {
  return Item.of('tetra:modular_double', {
    'minecraft:custom_data': {
      id: identifier,
      'double/head_left': 'double/basic_hammer_left',
      'double/head_right': 'double/basic_hammer_right',
      'double/basic_hammer_left_material': `basic_hammer/${headMaterial}`,
      'double/basic_hammer_right_material': `basic_hammer/${headMaterial}`,
      'double/handle': 'double/basic_handle',
      'double/basic_handle_material': `basic_handle/${handleMaterial}`,
      'double/binding': 'double/socket',
      'double/socket_material': 'double_socket/socket_nether_star',
    },
  });
}

function cdTetraScroll(key, glyphs, intricate, material, schematics, ribbon) {
  return Item.of('tetra:scroll_rolled', {
    'tetra:scroll_data': {
      key: key,
      schematics: schematics,
      intricate: intricate,
      material: material,
      ribbon: ribbon,
      glyphs: glyphs,
    },
  });
}

if (global.hasMod('tetra')) {
  StartupEvents.modifyCreativeTab('tetra:default', (event) => {
    // 三把成品锤：下界合金 / 龙炎钢 / 终结龙锭，均带龙星镶孔
    event.add([
      cdTetraHammer('ed5b188b-6aa1-4344-851e-f00f53fdb81f', 'netherite', 'forged_beam'),
      cdTetraHammer(
        '4259b5fa-1915-4e5f-b822-95e25771c3b4',
        'dragonsteel_fire_ingot',
        'forged_steel_ingot'
      ),
      cdTetraHammer('3a6bc724-5719-4b56-95dd-4b906dbe09d4', 'end_dragon_ingot', 'forged_beam'),
    ]);

    // 纪念卷轴与 mmt_curios 卷轴，仅作展示；对应合成配方见 server_scripts/mods/tetra
    event.add([
      cdTetraScroll(
        'bow/stave/remembrance_stave',
        [1, 1, 4, 5],
        true,
        1,
        ['tetra:bow/stave/remembrance_stave'],
        'c10000'
      ),
      cdTetraScroll(
        'mmt_curios/storm_combat',
        [3, 8, 1, 4],
        false,
        2,
        ['createdelightcore:mmt_curios/storm_combat'],
        '62d9ff'
      ),
      cdTetraScroll(
        'mmt_curios/hive_guard',
        [3, 8, 1, 4],
        false,
        2,
        ['createdelightcore:mmt_curios/hive_guard'],
        'f4bf45'
      ),
      cdTetraScroll(
        'mmt_curios/path_emblems',
        [3, 8, 1, 4],
        false,
        2,
        ['createdelightcore:mmt_curios/path_emblems'],
        'b78cff'
      ),
      cdTetraScroll(
        'mmt_curios/lunar_arcane',
        [3, 8, 1, 4],
        false,
        2,
        ['createdelightcore:mmt_curios/lunar_arcane'],
        '9aa8ff'
      ),
      cdTetraScroll(
        'mmt_curios/mars_guard',
        [3, 8, 1, 4],
        false,
        2,
        ['createdelightcore:mmt_curios/mars_guard'],
        'c85b48'
      ),
      cdTetraScroll(
        'mmt_curios/magnetic_precision',
        [3, 8, 1, 4],
        false,
        2,
        ['createdelightcore:mmt_curios/magnetic_precision'],
        'e64f9b'
      ),
      cdTetraScroll(
        'mmt_curios/ancient_purification',
        [3, 8, 1, 4],
        false,
        2,
        ['createdelightcore:mmt_curios/ancient_purification'],
        '78b35a'
      ),
      cdTetraScroll(
        'mmt_curios/deep_relic',
        [3, 8, 1, 4],
        false,
        2,
        ['createdelightcore:mmt_curios/deep_relic'],
        '315d83'
      ),
      cdTetraScroll(
        'mmt_curios/astral_dominion',
        [3, 8, 1, 4],
        false,
        2,
        ['createdelightcore:mmt_curios/astral_dominion'],
        'd08cff'
      ),
    ]);
  });

  // 部件页（原 ported/creative_tab/tetra.js 独有，合并至此）
  try {
    StartupEvents.modifyCreativeTab('createdelightcore:tetra_modul', (event) => {
      event.add(['createdelightcore:pale_steel_needle']);
    });
  } catch (err) {
    console.warn('[创造标签跳过] createdelightcore:tetra_modul -> ' + err);
  }
}
