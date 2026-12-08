// priority: 900
// 由 CDR main 自动提取的增量（Oceanic Delight）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['oceanic_delight:shrimp_chips', 'casualnessdelight:potato_chip'], () => {
    e.recipes.create
      .mixing('oceanic_delight:shrimp_chips', [
        '#crabbersdelight:shrimps',
        'casualnessdelight:potato_chip',
      ])
      .heated()
      .id('createdelightcore:shrimp_chips');
  });
  run(
    [
      'createdelightcore:unfried_shrimp',
      'oceanic_delight:shrimp_slices',
      'bakeries:flour',
      'c:egg_yolk',
    ],
    () => {
      e.recipes.create
        .mixing('createdelightcore:unfried_shrimp', [
          'oceanic_delight:shrimp_slices',
          'bakeries:flour',
          FluidIngredients('c:egg_yolk', 100),
        ])
        .id('createdelightcore:unfried_shrimp');
    }
  );
  run(['oceanic_delight:salmon_eggs', 'minecraft:salmon'], () => {
    e.recipes.create
      .mixing('oceanic_delight:salmon_eggs', 'minecraft:salmon')
      .id('createdelightcore:mixing/salmon_eggs');
  });
});

ServerEvents.tags('item', (e) => {
  const add = (tag, ids) => {
    const ok = ids.filter((id) => !id.includes(':') || global.cdrHasItem(id));
    if (!ok.length) return;
    try {
      e.add(tag, ok);
    } catch (err) {
      console.warn('[CDR标签跳过] ' + err);
    }
  };
  add('crabbersdelight:cooked_squid', ['oceanic_delight:grilled_squid_tentacles']);
});
