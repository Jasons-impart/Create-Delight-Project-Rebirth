// priority: 800
// 由 CDR 创造标签移植
try {
  StartupEvents.modifyCreativeTab('tetra:default', (e) => {
    const add = (arr) => global.cdTabAdd(e, arr.filter((i) => global.itemStackExists(i)));
    add([
      Item.of('tetra:modular_double'),
      Item.of('tetra:modular_double'),
      Item.of('tetra:modular_double'),
    ]);
    add([
      custom_scroll(
        [1, 1, 4, 5],
        1,
        'bow/stave/remembrance_stave',
        1,
        ['tetra:bow/stave/remembrance_stave'],
        'c10000'
      ),
      custom_scroll(
        [3, 8, 1, 4],
        0,
        'mmt_curios/storm_combat',
        2,
        ['createdelightcore:mmt_curios/storm_combat'],
        '62d9ff'
      ),
      custom_scroll(
        [3, 8, 1, 4],
        0,
        'mmt_curios/hive_guard',
        2,
        ['createdelightcore:mmt_curios/hive_guard'],
        'f4bf45'
      ),
      custom_scroll(
        [3, 8, 1, 4],
        0,
        'mmt_curios/path_emblems',
        2,
        ['createdelightcore:mmt_curios/path_emblems'],
        'b78cff'
      ),
      custom_scroll(
        [3, 8, 1, 4],
        0,
        'mmt_curios/lunar_arcane',
        2,
        ['createdelightcore:mmt_curios/lunar_arcane'],
        '9aa8ff'
      ),
      custom_scroll(
        [3, 8, 1, 4],
        0,
        'mmt_curios/mars_guard',
        2,
        ['createdelightcore:mmt_curios/mars_guard'],
        'c85b48'
      ),
      custom_scroll(
        [3, 8, 1, 4],
        0,
        'mmt_curios/magnetic_precision',
        2,
        ['createdelightcore:mmt_curios/magnetic_precision'],
        'e64f9b'
      ),
      custom_scroll(
        [3, 8, 1, 4],
        0,
        'mmt_curios/ancient_purification',
        2,
        ['createdelightcore:mmt_curios/ancient_purification'],
        '78b35a'
      ),
      custom_scroll(
        [3, 8, 1, 4],
        0,
        'mmt_curios/deep_relic',
        2,
        ['createdelightcore:mmt_curios/deep_relic'],
        '315d83'
      ),
      custom_scroll(
        [3, 8, 1, 4],
        0,
        'mmt_curios/astral_dominion',
        2,
        ['createdelightcore:mmt_curios/astral_dominion'],
        'd08cff'
      ),
    ]);
  });
  //添加tetra部件
  StartupEvents.modifyCreativeTab('createdelightcore:tetra_modul', (e) => {
    const add = (arr) => global.cdTabAdd(e, arr.filter((i) => global.itemStackExists(i)));
    add(['createdelightcore:pale_steel_needle']);
  });
} catch (err) {
  console.warn('[创造标签跳过] ' + err);
}
