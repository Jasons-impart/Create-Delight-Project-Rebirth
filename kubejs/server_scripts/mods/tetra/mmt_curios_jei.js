// mmt_curios 卷轴 JEI 展示
// 源：CDR 1.20.1 client_scripts/JEI.js（旧写法 JEIEvents.addItems）
// 1.21.1 (KubeJS 7)：JEIEvents 已被移除，且 RecipeViewerEvents 为服务端事件，
// 因此从 client_scripts 迁到 server_scripts，改用 RecipeViewerEvents.addEntries（对应 JEI addIngredientsAtRuntime）。
// 卷轴数据仍使用 Tetra 7.0 的 tetra:scroll_data 组件写法。

const mmtCuriosScrollJei = [
  ['storm_combat', '62d9ff'],
  ['hive_guard', 'f4bf45'],
  ['path_emblems', 'b78cff'],
  ['lunar_arcane', '9aa8ff'],
  ['mars_guard', 'c85b48'],
  ['magnetic_precision', 'e64f9b'],
  ['ancient_purification', '78b35a'],
  ['deep_relic', '315d83'],
  ['astral_dominion', 'd08cff'],
];

RecipeViewerEvents.addEntries('item', (event) => {
  mmtCuriosScrollJei.forEach(([key, ribbon]) => {
    event.add(
      Item.of('tetra:scroll_rolled', {
        'tetra:scroll_data': {
          key: `mmt_curios/${key}`,
          schematics: [`createdelightcore:mmt_curios/${key}`],
          intricate: false,
          material: 2,
          ribbon: ribbon,
          glyphs: [3, 8, 1, 4],
        },
      })
    );
  });
});
