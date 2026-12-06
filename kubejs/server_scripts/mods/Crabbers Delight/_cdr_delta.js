// priority: 900
// 由 CDR main 自动提取的增量（Crabbers Delight）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['farmersdelight:rice', 'crabbersdelight:seafood_gumbo'], () => {
    e.recipes.farmersdelight
      .cooking('meals', [
          '#crabbersdelight:lobster',
          '#crabbersdelight:shrimps',
          'farmersdelight:onion',
          'farmersdelight:rice',
          '#c:foods/cooked_pork',
        ],
        'crabbersdelight:seafood_gumbo',
        1.0,
        200,
        'bowl'
      )
      .id('createdelightcore:cooking/seafood_gumbo');
  });
  run(['alexsmobsup:lobster_tail', 'alexsmobsup:cooked_lobster_tail'], () => {
    e.recipes.farmersdelight
      .cooking('alexsmobsup:lobster_tail', 'alexsmobsup:cooked_lobster_tail', 1.0, 200)
      .id('createdelightcore:cooked_lobster_tail');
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
  add('crabbersdelight:cooked_seafood', [
    'alexsmobsup:cooked_lobster_tail',
    'oceanic_delight:shrimp_slices',
  ]);
  add('crabbersdelight:raw_seafood', ['alexsmobsup:lobster_tail']);
  add('crabbersdelight:lobster', [
    'crabbersdelight:clawster',
    'crabbersdelight:cooked_clawster',
    'alexsmobsup:lobster_tail',
    'alexsmobsup:cooked_lobster_tail',
    'alexscavesup:trilocaris_tail',
    'alexscavesup:cooked_trilocaris_tail',
  ]);
  add('alexsmobsup:seal_foodstuffs', [
    'crabbersdelight:clawster',
    'crabbersdelight:cooked_crab',
    'crabbersdelight:crab',
    'crabbersdelight:crab_legs',
    'crabbersdelight:raw_clam_meat',
    'crabbersdelight:cooked_clam_meat',
    'crabbersdelight:shrimp',
    'crabbersdelight:cooked_shrimp',
    'oceanic_delight:shrimp_slices',
    'crabbersdelight:clawster',
    'crabbersdelight:cooked_clawster',
  ]);
  add('crabbersdelight:crab', [
    'crabbersdelight:crab',
    'crabbersdelight:cooked_crab',
    'crabbersdelight:crab_legs',
  ]);
  add('crabbersdelight:shrimps', [
    'crabbersdelight:shrimp',
    'crabbersdelight:cooked_shrimp',
    'oceanic_delight:shrimp_slices',
  ]);
  add('c:shrimps', [
    'crabbersdelight:shrimp',
    'crabbersdelight:cooked_shrimp',
    'oceanic_delight:shrimp_slices',
  ]);
  add('c:crab_meat', ['crabbersdelight:crab_legs']);
  add('c:crab_leg', ['crabbersdelight:crab_legs']);
});
