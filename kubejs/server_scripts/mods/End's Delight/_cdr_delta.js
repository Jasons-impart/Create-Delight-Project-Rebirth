// priority: 900
// 由 CDR main 自动提取的增量（End's Delight）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['create_central_kitchen:chorus_fruit_wine', 'minecraft:sugar'], () => {
    e.recipes.create.mixing(Fluid.of('create_central_kitchen:chorus_fruit_wine', 250), [
      'minecraft:sugar',
      Ingredient.of('#c:chorus_fruits', 2),
    ]);
  });
  run(
    [
      'create_central_kitchen:chorus_fruit_bubble_tea',
      'ends_delight:ender_pearl_grain',
      'minecraft:sugar',
      'c:milk',
      'farmersrespite:black_tea',
    ],
    () => {
      e.recipes.create
        .mixing(Fluid.of('create_central_kitchen:chorus_fruit_bubble_tea', 500), [
          '#c:chorus_fruits',
          'ends_delight:ender_pearl_grain',
          'minecraft:sugar',
          FluidIngredients('c:milk', 200),
          Fluid.of('farmersrespite:black_tea', 100),
        ])
        .id('createdelightcore:food/bubble_tea');
    }
  );
  run(['minecraft:glass_bottle'], () => {
    e.recipes.create.filling(`ends_delight:bubble_tea`, [
      'minecraft:glass_bottle',
      Fluid.of(`create_central_kitchen:chorus_fruit_bubble_tea`, 250),
    ]);
  });
  run(['minecraft:glass_bottle'], () => {
    e.recipes.create.emptying(
      ['minecraft:glass_bottle', Fluid.of(`create_central_kitchen:chorus_fruit_bubble_tea`, 250)],
      `ends_delight:bubble_tea`
    );
  });
  run(['ends_delight:liquid_dragon_egg', 'ends_delight:half_dragon_egg_shell'], () => {
    e.recipes.farmersdelight
      .cutting('#c:dragonegg', '#minecraft:axes', [
        'ends_delight:liquid_dragon_egg',
        'ends_delight:half_dragon_egg_shell',
      ])
      .id('createdelightcore:cutting/dragon_egg_manual_only');
  });
  run(
    ['ends_delight:ender_pearl_grain', 'create_dragons_plus:dragon_breath', 'createcafe:raw_boba'],
    () => {
      e.recipes.vintageimprovements.pressurizing('ends_delight:ender_pearl_grain', [
        Fluid.of('create_dragons_plus:dragon_breath', 5),
        'createcafe:raw_boba',
      ]);
    }
  );
  run(['minecraft:ender_pearl'], () => {
    e.recipes.create.cutting('4x ends_delight:ender_pearl_grain', 'minecraft:ender_pearl');
  });
  run(['minecraft:ender_pearl'], () => {
    e.recipes.create.compacting('minecraft:ender_pearl', ['4x ends_delight:ender_pearl_grain']);
  });
  run(['createdelightcore:chorus_sauce', 'ends_delight:chorus_succulent'], () => {
    e.recipes.create
      .mixing(Fluid.of('createdelightcore:chorus_sauce', 250), [
        'ends_delight:chorus_succulent',
        '#c:chorus_fruits',
      ])
      .heated()
      .id('createdelightcore:mixing/chorus_sauce');
  });
  run(['ends_delight:chorus_sauce', 'createdelightcore:chorus_sauce', 'minecraft:bowl'], () => {
    e.recipes.create
      .filling('ends_delight:chorus_sauce', [
        Fluid.of('createdelightcore:chorus_sauce', 250),
        'minecraft:bowl',
      ])
      .id('createdelightcore:filling/chorus_sauce');
  });
  run(['createdelightcore:chorus_sauce', 'minecraft:bowl', 'ends_delight:chorus_sauce'], () => {
    e.recipes.create
      .emptying(
        [Fluid.of('createdelightcore:chorus_sauce', 250), 'minecraft:bowl'],
        'ends_delight:chorus_sauce'
      )
      .id('createdelightcore:emptying/chorus_sauce');
  });
  run(
    [
      'ends_delight:raw_ender_sausage',
      'ratatouille:sausage_casing',
      'createdelightcore:chorus_sauce',
    ],
    () => {
      e.recipes.ratatouille
        .squeezing('ends_delight:raw_ender_sausage', [
          'ratatouille:sausage_casing',
          Fluid.of('createdelightcore:chorus_sauce', 250),
          '#c:raw_dragon_meat',
        ])
        .id('createdelightcore:squeezing/ender_sausage');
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
  add('c:dragonegg', [
    'iceandfire:dragonegg_red',
    'iceandfire:dragonegg_bronze',
    'iceandfire:dragonegg_gray',
    'iceandfire:dragonegg_blue',
    'iceandfire:dragonegg_white',
    'iceandfire:dragonegg_sapphire',
    'iceandfire:dragonegg_green',
    'iceandfire:dragonegg_black',
    'iceandfire:dragonegg_electric',
    'iceandfire:dragonegg_copper',
    'iceandfire:dragonegg_amythest',
    'iceandfire:dragonegg_silver',
    'minecraft:dragon_egg',
  ]);
});
