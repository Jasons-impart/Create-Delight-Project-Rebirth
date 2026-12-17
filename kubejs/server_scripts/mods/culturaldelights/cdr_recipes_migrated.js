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

  run(['corn_delight:cornbread', 'corn_delight:cornbread_stuffing', 'minecraft:bowl'], () => {
    e.recipes.farmersdelight
      .cooking(
        'meals',
        ['corn_delight:cornbread', '#c:vegetables', '#c:sausage', 'farmersdelight:onion'],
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
});
