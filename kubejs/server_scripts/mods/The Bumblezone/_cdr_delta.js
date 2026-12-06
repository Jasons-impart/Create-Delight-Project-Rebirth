// priority: 900
// 由 CDR main 自动提取的增量（The Bumblezone）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['the_bumblezone:royal_jelly_block', 'the_bumblezone:royal_jelly_fluid_still'], () => {
    e.recipes.create
      .compacting(
        'the_bumblezone:royal_jelly_block',
        Fluid.of('the_bumblezone:royal_jelly_fluid_still', 1000)
      )
      .id('createdelightcore:compacting/royal_jelly');
  });
  run(['minecraft:honey_block', 'create:honey'], () => {
    e.recipes.create
      .compacting('minecraft:honey_block', Fluid.of('create:honey', 1000))
      .id('createdelightcore:compacting/honey');
  });
  run(['the_bumblezone:royal_jelly_fluid_still', 'the_bumblezone:royal_jelly_block'], () => {
    e.recipes.create
      .mixing(
        Fluid.of('the_bumblezone:royal_jelly_fluid_still', 1000),
        'the_bumblezone:royal_jelly_block'
      )
      .heated()
      .id('createdelightcore:mixing/royal_jelly');
  });
  run(
    ['the_bumblezone:royal_jelly_block', 'the_bumblezone:royal_jelly_bucket', 'minecraft:bucket'],
    () => {
      e.recipes.kubejs
        .shapeless('the_bumblezone:royal_jelly_block', 'the_bumblezone:royal_jelly_bucket')
        .replaceIngredient('the_bumblezone:royal_jelly_bucket', 'minecraft:bucket')
        .id('createdelightcore:royal_jelly_bucket/to_royal_jelly_block');
    }
  );
  run(
    ['the_bumblezone:royal_jelly_bucket', 'minecraft:bucket', 'the_bumblezone:royal_jelly_block'],
    () => {
      e.recipes.kubejs
        .shapeless('the_bumblezone:royal_jelly_bucket', [
          'minecraft:bucket',
          'the_bumblezone:royal_jelly_block',
        ])
        .id('createdelightcore:royal_jelly_bucket/from_royal_jelly_block');
    }
  );
  run(
    [
      'the_bumblezone:royal_jelly_bottle',
      'minecraft:glass_bottle',
      'the_bumblezone:royal_jelly_fluid_still',
    ],
    () => {
      e.recipes.create
        .filling('the_bumblezone:royal_jelly_bottle', [
          'minecraft:glass_bottle',
          Fluid.of('the_bumblezone:royal_jelly_fluid_still', 250),
        ])
        .id('createdelightcore:filling/royal_jelly_bottle');
    }
  );
  run(['create:honey', 'minecraft:bucket', 'create:honey_bucket'], () => {
    e.recipes.create
      .emptying([Fluid.of('create:honey', 1000), 'minecraft:bucket'], 'create:honey_bucket')
      .id('createdelightcore:emptying/honey_bucket');
  });
  run(['minecraft:honey_bottle', 'minecraft:glass_bottle', 'create:honey'], () => {
    e.recipes.create
      .filling('minecraft:honey_bottle', ['minecraft:glass_bottle', Fluid.of('create:honey', 250)])
      .id('createdelightcore:filling/honey_bottle');
  });
  run(
    ['create:honey_bucket', 'minecraft:bucket', 'minecraft:honey_bottle', 'minecraft:glass_bottle'],
    () => {
      e.recipes.kubejs
        .shapeless('create:honey_bucket', ['minecraft:bucket', '4x minecraft:honey_bottle'])
        .replaceIngredient('minecraft:honey_bottle', 'minecraft:glass_bottle')
        .id('createdelightcore:honey_bucket/from_honey_bottle');
    }
  );
  run(['the_bumblezone:bee_bread', 'the_bumblezone:pollen_puff', 'create:honey'], () => {
    e.recipes.create
      .filling('the_bumblezone:bee_bread', [
        'the_bumblezone:pollen_puff',
        Fluid.of('create:honey', 250),
      ])
      .id('filling/bee_bread');
  });
  run(
    [
      'the_bumblezone:bee_bread',
      'minecraft:beetroot',
      'minecraft:potatoes',
      'minecraft:honeycomb',
      'the_bumblezone:bee_stinger',
      'the_bumblezone:bee_soup',
      'minecraft:bowl',
    ],
    () => {
      e.recipes.farmersdelight
        .cooking('meals', [
            'the_bumblezone:bee_bread',
            'minecraft:beetroot',
            'minecraft:potatoes',
            'minecraft:honeycomb',
            'minecraft:honeycomb',
            'the_bumblezone:bee_stinger',
          ],
          'the_bumblezone:bee_soup',
          1.0,
          200,
          'minecraft:bowl'
        )
        .id('createdelightcore:cook/bee_soup');
    }
  );
  run(['create:honey', 'minecraft:water', 'the_bumblezone:honey_crystal_shards'], () => {
    e.recipes.create
      .mixing(
        Fluid.of('create:honey', 50),
        [Fluid.of('minecraft:water', 50), 'the_bumblezone:honey_crystal_shards'],
        200
      )
      .heated()
      .id('createdelightcore:mixing/honey_crystal_shards');
  });
  run(
    ['minecraft:honeycomb', 'create:honey', 'the_bumblezone:filled_porous_honeycomb_block'],
    () => {
      e.recipes.create
        .compacting(
          ['minecraft:honeycomb', Fluid.of('create:honey', 250)],
          'the_bumblezone:filled_porous_honeycomb_block'
        )
        .id('createdelightcore:compacting/filled_porous_honeycomb_block');
    }
  );
  run(['minecraft:honeycomb', 'the_bumblezone:porous_honeycomb_block'], () => {
    e.recipes.create
      .compacting('minecraft:honeycomb', 'the_bumblezone:porous_honeycomb_block')
      .id('createdelightcore:compacting/porous_honeycomb_block');
  });
  run(['minecraft:honeycomb', 'the_bumblezone:empty_honeycomb_brood_block'], () => {
    e.recipes.create
      .compacting('minecraft:honeycomb', 'the_bumblezone:empty_honeycomb_brood_block')
      .id('createdelightcore:compacting/empty_honeycomb_brood_block');
  });
  run(
    ['create:honey', 'the_bumblezone:sugar_water_still', 'the_bumblezone:royal_jelly_fluid_still'],
    () => {
      e.recipes.create.mixing(Fluid.of('create:honey', 100), [
        Fluid.of('the_bumblezone:sugar_water_still', 100),
        Fluid.of('the_bumblezone:royal_jelly_fluid_still', 5),
      ]);
    }
  );
  run(['create_enchantment_industry:experience', 'the_bumblezone:glistering_honey_crystal'], () => {
    e.recipes.vintageimprovements
      .vacuumizing('5x the_bumblezone:glistering_honey_crystal', [
        Fluid.of('create_enchantment_industry:experience', 30),
        'the_bumblezone:glistering_honey_crystal',
      ])
      .id('createdelightcore:vacuumizing/glistering_honey_crystal');
  });
  run(['createdelightcore:base_syrup', 'the_bumblezone:sugar_water_still'], () => {
    e.recipes.vintageimprovements.pressurizing(
      [Fluid.of('createdelightcore:base_syrup', 50), Fluid.water(500)],
      Fluid.of('the_bumblezone:sugar_water_still', 500)
    );
  });
  run(
    [
      'createdelightcore:unactivated_crystalline_flower',
      'the_bumblezone:crystalline_flower',
      'create_enchantment_industry:experience',
    ],
    () => {
      {
        let iner = 'createdelightcore:unactivated_crystalline_flower';
        e.recipes.create
          .sequenced_assembly('the_bumblezone:crystalline_flower', iner, [
            e.recipes.create.filling(iner, [
              iner,
              Fluid.of('create_enchantment_industry:experience', 1000),
            ]),
          ])
          .transitionalItem(iner)
          .loops(8)
          .id('createdelightcore:sequenced_assembly/crystalline_flower_activate');
      }
    }
  );
  run(
    [
      'the_bumblezone:sugar_water_bottle',
      'minecraft:glass_bottle',
      'the_bumblezone:sugar_water_still',
    ],
    () => {
      e.recipes.create.filling('the_bumblezone:sugar_water_bottle', [
        'minecraft:glass_bottle',
        Fluid.of('the_bumblezone:sugar_water_still', 250),
      ]);
    }
  );
  run(
    [
      'minecraft:glass_bottle',
      'the_bumblezone:sugar_water_still',
      'the_bumblezone:sugar_water_bottle',
    ],
    () => {
      e.recipes.create.emptying(
        ['minecraft:glass_bottle', Fluid.of('the_bumblezone:sugar_water_still', 250)],
        'the_bumblezone:sugar_water_bottle'
      );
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
  add('the_bumblezone:crystalline_flower/cannot_consume', [
    'minecraft:clay_ball',
    'minecraft:clay',
  ]);
  add('the_bumblezone:crystalline_flower/xp_2_when_consumed', ['create:experience_nugget']);
  add('the_bumblezone:crystalline_flower/xp_5_when_consumed', ['create:experience_block']);
});
