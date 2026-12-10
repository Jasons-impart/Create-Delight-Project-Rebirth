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


  run(['bakeries:egg_tart_shell', 'createdelightcore:puff_pastry'], () => {
    e.recipes.bakeries.dough_crafting_table(
      'bakeries:egg_tart_shell',
      'createdelightcore:puff_pastry',
      3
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
