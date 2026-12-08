// 任务书缺失物品的可复现配方（移植自 Dev 的 91_quest_missing_recipes.js）
// 1.21.1 已有原生配方的不再重复注册；
// createdelightcore:electrolyzer / oxygen_tank / sturdy_oxygen_tank 已由 ported_cdr/northstar/recipe.js 定义，此处不再重复。
ServerEvents.recipes((event) => {
  // ---- createdelight 自建物品（无等价物）----
  event
    .shaped('createdelight:orbital_telemetry_scanner', [' T ', 'ACP', ' B '], {
      T: 'minecraft:spyglass',
      A: 'northstar:advanced_circuit',
      C: 'create:precision_mechanism',
      P: 'northstar:titanium_sheet',
      B: 'create:brass_casing',
    })
    .id('createdelight:missing/orbital_telemetry_scanner');

  // 红豆种子：与红豆箱互转（1.20.1 打包配方）
  event
    .shaped('neapolitan:adzuki_crate', ['AAA', 'AAA', 'AAA'], {
      A: 'createdelight:adzuki_beans_seed',
    })
    .id('createdelight:missing/adzuki_crate_packing');

  event
    .shapeless('9x createdelight:adzuki_beans_seed', ['neapolitan:adzuki_crate'])
    .id('createdelight:missing/adzuki_crate_unpacking');
});
