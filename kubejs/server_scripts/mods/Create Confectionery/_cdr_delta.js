// priority: 900
// 由 CDR main 自动提取的增量（Create Confectionery）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['create_confectionery:caramel'], () => {
    e.recipes.create.mixing(
      Fluid.of('create_confectionery:caramel', 250),
      [Fluid.water(250), '2x minecraft:sugar'],
      500
    );
  });
  run(
    ['createcafe:caramel_iced_coffee', 'createcafe:iced_coffee', 'create_confectionery:caramel'],
    () => {
      e.recipes.create
        .filling('createcafe:caramel_iced_coffee', [
          'createcafe:iced_coffee',
          Fluid.of('create_confectionery:caramel', 250),
        ])
        .id('createdelightcore:filling/coffee/caramel_iced_coffee_filling');
    }
  );
  run(
    ['corn_delight:caramel_popcorn', 'culturaldelights:popcorn', 'create_confectionery:caramel'],
    () => {
      e.recipes.create
        .filling('corn_delight:caramel_popcorn', [
          'culturaldelights:popcorn',
          Fluid.of('create_confectionery:caramel', 250),
        ])
        .id('createdelightcore:caramel_popcorn');
    }
  );
  run(
    [
      'create_confectionery:bar_of_caramel',
      'culturaldelights:corn_kernels',
      'corn_delight:caramel_popcorn',
    ],
    () => {
      e.recipes.farmersdelight
        .cooking('meals', ['create_confectionery:bar_of_caramel', 'culturaldelights:corn_kernels'],
          'corn_delight:caramel_popcorn',
          1.0,
          200
        )
        .id('createdelightcore:cooking/caramel_popcorn');
    }
  );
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
  add('createdelightcore:chocolate_candy', [
    'create_confectionery:chocolate_candy',
    'create_confectionery:chocolate_candy_1',
    'create_confectionery:chocolate_candy_2',
    'create_confectionery:chocolate_candy_3',
    'create_confectionery:black_chocolate_candy',
    'create_confectionery:black_chocolate_candy_1',
    'create_confectionery:black_chocolate_candy_2',
    'create_confectionery:black_chocolate_candy_3',
    'create_confectionery:white_chocolate_candy',
    'create_confectionery:white_chocolate_candy_1',
    'create_confectionery:white_chocolate_candy_2',
    'create_confectionery:white_chocolate_candy_3',
    'create_confectionery:ruby_chocolate_candy',
    'create_confectionery:ruby_chocolate_candy_1',
    'create_confectionery:ruby_chocolate_candy_2',
    'create_confectionery:ruby_chocolate_candy_3',
  ]);
  add('createdelightcore:glazed_berries', [
    'create:chocolate_glazed_berries',
    'create_confectionery:black_chocolate_glazed_berries',
    'create_confectionery:white_chocolate_glazed_berries',
    'create_confectionery:caramel_glazed_berries',
    'create_confectionery:ruby_chocolate_glazed_berries',
  ]);
});
