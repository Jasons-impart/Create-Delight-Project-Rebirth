// priority: 900
// 由 CDR main 自动提取的增量（Brewin and Chewin）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['create:honey', 'minecraft:honey_bottle', 'minecraft:glass_bottle'], () => {
    e.recipes.brewinandchewin
      .keg_pouring(
        'create:honey',
        'minecraft:honey_bottle',
        250,
        true,
        'minecraft:glass_bottle',
        false
      )
      .id('brewinandchewin:pouring/honey_bottle');
  });
  run(['create:honey', 'create:honey_bucket', 'minecraft:bucket'], () => {
    e.recipes.brewinandchewin
      .keg_pouring('create:honey', 'create:honey_bucket', 1000, true, 'minecraft:bucket', false)
      .id('brewinandchewin:pouring/honey_bucket');
  });
  run(
    [
      'create_bic_bit:curdled_milk',
      'brewinandchewin:unripe_flaxen_cheese_wheel',
      'minecraft:honeycomb',
    ],
    () => {
      e.recipes.brewinandchewin
        .keg_pouring(
          'create_bic_bit:curdled_milk',
          'brewinandchewin:unripe_flaxen_cheese_wheel',
          1000,
          false,
          'minecraft:honeycomb',
          false
        )
        .id('brewinandchewin:pouring/unripe_flaxen_cheese_wheel');
    }
  );
  run(
    ['create_bic_bit:curdled_milk', 'create_bic_bit:curdled_milk_bucket', 'minecraft:bucket'],
    () => {
      e.recipes.brewinandchewin
        .keg_pouring(
          'create_bic_bit:curdled_milk',
          'create_bic_bit:curdled_milk_bucket',
          1000,
          true,
          'minecraft:bucket',
          false
        )
        .id('brewinandchewin:pouring/curdled_milk_bucket');
    }
  );
});

ServerEvents.tags('block', (e) => {
  const add = (tag, ids) => {
    const ok = ids.filter((id) => !id.includes(':') || global.cdrHasBlock(id));
    if (!ok.length) return;
    try {
      e.add(tag, ok);
    } catch (err) {
      console.warn('[CDR标签跳过] ' + err);
    }
  };
  add('brewinandchewin:freeze_sources', [
    'ratatouille:frozen_block',
    'createdelightcore:snowman_cooler',
  ]);
});
