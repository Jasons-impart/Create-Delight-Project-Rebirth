// priority: 900
// 由 CDR main 自动提取的增量（Cultural Delights）。每条配方都做存在性守卫，缺物品时静默跳过。
ServerEvents.recipes((event) => {
  const e = event;
  const run = (ids, fn) => {
    if (!ids.every((id) => !id.includes(':') || global.cdrHasItem(id))) return;
    try {
      fn();
    } catch (err) {
      console.warn('[CDR增量跳过] ' + err);
    }
  };
  run(['corn_delight:corn_kernel_bag'], () => {
    e.recipes.kubejs
      .shapeless('9x culturaldelights:corn_kernels', 'corn_delight:corn_kernel_bag')
      .id('createdelightcore:corn_kernels');
  });
  run(['culturaldelights:corn_kernels'], () => {
    e.recipes.create
      .milling(
        [
          '2x createdelightcore:corn_flour',
          CreateItem.of('2x createdelightcore:corn_flour', 0.5),
        ],
        'culturaldelights:corn_kernels'
      )
      .id('createdelightcore:milling/corn_flour');
  });
  run(['culturaldelights:corn_dough', 'createdelightcore:corn_flour'], () => {
    e.recipes.create
      .mixing('culturaldelights:corn_dough', [Fluid.water(50), 'createdelightcore:corn_flour'])
      .id('culturaldelights:mixing/corn_dough');
  });
  run(['culturaldelights:corn_dough', 'createdelightcore:corn_flour'], () => {
    e.recipes.create.splashing('culturaldelights:corn_dough', 'createdelightcore:corn_flour');
  });
  run(['corn_delight:tortilla_raw', 'culturaldelights:corn_dough'], () => {
    e.recipes.create
      .pressing(
        ['corn_delight:tortilla_raw', CreateItem.of('corn_delight:tortilla_raw', 0.5)],
        'culturaldelights:corn_dough'
      )
      .id('createdelightcore:pressing/tortilla_raw');
  });
  run(['corn_delight:tortilla_raw', 'culturaldelights:corn_dough'], () => {
    e.recipes.kubejs
      .shapeless('corn_delight:tortilla_raw', 'culturaldelights:corn_dough')
      .id('createdelightcore:crafting/tortilla_raw');
  });
  run(['corn_delight:cornbread', 'corn_delight:cornbread_stuffing', 'minecraft:bowl'], () => {
    e.recipes.farmersdelight
      .cooking('meals', ['corn_delight:cornbread', '#c:vegetables', '#c:sausage', 'farmersdelight:onion'],
        'corn_delight:cornbread_stuffing',
        1.0,
        200,
        'minecraft:bowl'
      )
      .id('createdelightcore:cooking/cornbread_stuffing');
  });
  run(['createdelightcore:raw_empanada'], () => {
    e.recipes.kubejs
      .shapeless('createdelightcore:raw_empanada', [
        '2x culturaldelights:corn_dough',
        '#culturaldelights:avocados',
        'farmersdelight:tomato',
        'farmersdelight:onion',
      ])
      .id('culturaldelights:cooking/empanada');
  });
  run(['minecraft:dried_kelp', 'createdelightcore:empty_riceball'], () => {
    e.recipes.kubejs
      .shapeless('2x culturaldelights:rice_ball', [
        'minecraft:dried_kelp',
        'createdelightcore:empty_riceball',
        'createdelightcore:empty_riceball',
        '#alexscavesup:sweet_berries',
        '#c:raw_fishes/salmon',
      ])
      .id('culturaldelights:rice_ball');
  });
});
