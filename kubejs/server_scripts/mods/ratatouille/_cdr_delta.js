// priority: 900
// 由 CDR main 自动提取的增量（ratatouille）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['luncheonmeatsdelight:flesh_mud', 'bakeries:flour'], () => {
    e.recipes.create
      .mixing(Fluid.of('luncheonmeatsdelight:flesh_mud', 250), [
        '#c:meat/raw',
        '#c:salt',
        'bakeries:flour',
      ])
      .id('createdelightcore:mixing/mince_meat');
  });
  run(['createdelightcore:cake_batter', 'c:milk', 'c:egg_yolk', 'minecraft:sugar'], () => {
    e.recipes.create
      .mixing(Fluid.of('createdelightcore:cake_batter', 1000), [
        FluidIngredients('c:milk', 250),
        FluidIngredients('c:egg_yolk', 250),
        '2x bakeries:flour',
        'minecraft:sugar',
      ])
      .id('createdelightcore:mixing/cake_batter');
  });
  run(
    ['ratatouille:cake_mold_filled', 'ratatouille:cake_mold', 'createdelightcore:cake_batter'],
    () => {
      e.recipes.create
        .filling('ratatouille:cake_mold_filled', [
          'ratatouille:cake_mold',
          Fluid.of('createdelightcore:cake_batter', 500),
        ])
        .id('createdelightcore:filling/cake_mold_filled');
    }
  );
  run(['neapolitan:chocolate_cake', 'ratatouille:cake_base', 'create:chocolate'], () => {
    e.recipes.create
      .filling('neapolitan:chocolate_cake', [
        'ratatouille:cake_base',
        Fluid.of('create:chocolate', 1000),
      ])
      .id('createdelightcore:filling/chocolate_cake');
  });
  run(
    [
      'farmersrespite:coffee_cake',
      'ratatouille:cake_base',
      'createdelightcore:espresso_fluid',
      'createcafe:roasted_coffee_beans',
    ],
    () => {
      e.recipes.create.sequenced_assembly('farmersrespite:coffee_cake', 'ratatouille:cake_base', [
        e.recipes.create.filling('ratatouille:cake_base', [
          'ratatouille:cake_base',
          Fluid.of('createdelightcore:espresso_fluid', 1000),
        ]),
        cd_deploy('ratatouille:cake_base', [
          'ratatouille:cake_base',
          'createcafe:roasted_coffee_beans',
        ]),
      ]);
    }
  );
  run(
    [
      'mynethersdelight:magma_cake_block',
      'ratatouille:cake_base',
      'minecraft:gunpowder',
      'minecraft:bucket',
      'mynethersdelight:hot_cream',
      'minecraft:magma_cream',
    ],
    () => {
      e.recipes.create.sequenced_assembly(
        'mynethersdelight:magma_cake_block',
        'ratatouille:cake_base',
        [
          e.recipes.create.filling(iner, [iner, Fluid.lava(250)]),
          cd_step_deploying(iner, iner, 'minecraft:gunpowder'),
          cd_deploy(
            [iner, 'minecraft:bucket'],
            [iner, 'mynethersdelight:hot_cream']
          ),
          cd_step_deploying(iner, iner, 'minecraft:magma_cream'),
        ]
      );
    }
  );
  run(['createdelightcore:blaze_cake_batter', 'createdelightcore:cake_batter'], () => {
    e.recipes.create
      .mixing(Fluid.of('createdelightcore:blaze_cake_batter', 1000), [
        Fluid.of('createdelightcore:cake_batter', 1000),
        '2x create:cinder_flour',
      ])
      .id('createdelightcore:mixing/blaze_cake_batter');
  });
  run(['createdelightcore:blaze_cake_batter'], () => {
    e.recipes.create
      .compacting('4x create:blaze_cake_base', [
        Fluid.of('createdelightcore:blaze_cake_batter', 1000),
      ])
      .id('createdelightcore:compacting/blaze_cake_base');
  });
  run(
    ['minecraft:milk', 'ratatouille:cocoa_powder', 'minecraft:sugar', 'farmersrespite:hot_cocoa'],
    () => {
      e.recipes.farmersrespite
        .brewing(
          { fluid: 'minecraft:milk', count: 1000 },
          ['ratatouille:cocoa_powder', 'minecraft:sugar'],
          { fluid: 'farmersrespite:hot_cocoa', count: 1000 },
          200,
          0.35
        )
        .id('createdelightcore:brewing/hot_cocoa_from_milk');
    }
  );
  run(
    [
      'ratatouille:raw_sausage',
      'ratatouille:sausage_casing',
      'luncheonmeatsdelight:flesh_mud',
      'minecraft:sugar',
    ],
    () => {
      e.recipes.ratatouille
        .squeezing('ratatouille:raw_sausage', [
          'ratatouille:sausage_casing',
          Fluid.of('luncheonmeatsdelight:flesh_mud', 250),
          'minecraft:sugar',
        ])
        .id('createdelightcore:squeezing/raw_sausage');
    }
  );
  run(['mynethersdelight:hotdog'], () => {
    e.recipes.kubejs
      .shapeless('mynethersdelight:hotdog', ['#c:sausage/cooked', '#c:bread'])
      .id('createdelightcore:hotdog');
  });
  run(['bakeries:egg_tart_shell', 'createdelightcore:puff_pastry'], () => {
    e.recipes.bakeries.dough_crafting_table(
      'bakeries:egg_tart_shell',
      'createdelightcore:puff_pastry',
      3
    );
  });
  run(['createdelightcore:egg_yolk', 'ratatouille:egg_shell'], () => {
    e.recipes.create
      .emptying([Fluid.of('createdelightcore:egg_yolk', 250), 'ratatouille:egg_shell'], '#c:eggs')
      .id('createdelightcore:emptying/yolk');
  });
  run(['createdelightcore:egg_yolk', 'ratatouille:egg_shell'], () => {
    e.recipes.create
      .emptying(
        [Fluid.of('createdelightcore:egg_yolk', 1000), 'ratatouille:egg_shell'],
        '#c:bigger_eggs'
      )
      .id('createdelightcore:emptying/more_yolk');
  });
  run(
    [
      'createdelightcore:artificial_egg_yolk',
      'createdelightcore:soya_milk',
      'createdelightcore:slime',
    ],
    () => {
      e.recipes.create
        .mixing(Fluid.of('createdelightcore:artificial_egg_yolk', 250), [
          Fluid.of('createdelightcore:soya_milk', 250),
          Fluid.of('createdelightcore:slime', 30),
        ])
        .id('createdelightcore:mixing/artificial_egg_yolk');
    }
  );
  run(['mynethersdelight:ghasmati'], () => {
    e.recipes.kubejs
      .shapeless('2x mynethersdelight:ghast_dough', [
        '#c:eggs',
        'mynethersdelight:ghasmati',
        'mynethersdelight:ghasmati',
        '#c:eggs',
      ])
      .id('createdelightcore:crafting/ghast_dough_manual_only');
  });
  run(['mynethersdelight:ghast_dough', 'c:egg_yolk', 'mynethersdelight:ghasmati'], () => {
    e.recipes.create
      .mixing('mynethersdelight:ghast_dough', [
        FluidIngredients('c:egg_yolk', 100),
        'mynethersdelight:ghasmati',
      ])
      .id('createdelightcore:mixing/ghast_dough');
  });
  run(['vintagedelight:oat_dough', 'c:egg_yolk', 'vintagedelight:raw_oats'], () => {
    e.recipes.create
      .mixing('vintagedelight:oat_dough', [
        FluidIngredients('c:egg_yolk', 50),
        'vintagedelight:raw_oats',
      ])
      .id('createdelightcore:mixing/oat_dough');
  });
  run(['createdelightcore:oat_bread', 'vintagedelight:oat_dough'], () => {
    e.recipes.minecraft
      .smoking(Item.of('createdelightcore:oat_bread'), 'vintagedelight:oat_dough')
      .id('createdelightcore:bread_from_smoking');
  });
  run(['createdelightcore:oat_bread', 'vintagedelight:oat_dough'], () => {
    e.recipes.minecraft
      .smelting(Item.of('createdelightcore:oat_bread'), 'vintagedelight:oat_dough')
      .id('createdelightcore:bread_from_smelting');
  });
  run(['farmersdelight:rice', 'minecraft:sugar', 'fruitsdelight:mangosteen_cake'], () => {
    e.recipes.farmersdelight.cooking('meals', [
        'farmersdelight:rice',
        'minecraft:sugar',
        'minecraft:sugar',
        '#c:fruits/mangosteen',
        '#c:fruits/mangosteen',
      ],
      'fruitsdelight:mangosteen_cake',
      1.0,
      200
    );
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
  add('c:bars/chocolate', [
    'create_confectionery:bar_of_white_chocolate',
    'create_confectionery:bar_of_ruby_chocolate',
    'create_confectionery:bar_of_black_chocolate',
  ]);
  add('supplementaries:chocolate_bars', [
    'create_confectionery:bar_of_white_chocolate',
    'create_confectionery:bar_of_ruby_chocolate',
    'create_confectionery:bar_of_black_chocolate',
  ]);
  add('c:chorus_fruits', ['ends_delight:chorus_fruit_grain', 'minecraft:chorus_fruit']);
});
