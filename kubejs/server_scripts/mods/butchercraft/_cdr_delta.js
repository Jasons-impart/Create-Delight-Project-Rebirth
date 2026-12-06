// priority: 900
// 由 CDR main 自动提取的增量（Butchercraft）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['supplementaries:soap', 'minecraft:water_bucket', 'butchercraft:lard'], () => {
    e.recipes.minecraft
      .crafting_shapeless('supplementaries:soap', [
        Item.of('minecraft:water_bucket'),
        '4x supplementaries:ash',
        'butchercraft:lard',
      ])
      .id('createdelightcore:soap');
  });
  run(['butchercraft:pork_roast', 'minecraft:bone'], () => {
    // e.recipes.create.sequenced_assembly("2x farmersdelight:ham", "butchercraft:pork_roast", [
    //     cd_deploy("butchercraft:pork_roast", ["butchercraft:pork_roast", "minecraft:bone"]),
    //     cd_deploy("butchercraft:pork_roast", ["butchercraft:pork_roast", "minecraft:bone"]),
    //     e.recipes.create.cutting("butchercraft:pork_roast", "butchercraft:pork_roast")
    // ]
    // );
  });
  run(
    ['butchercraft:blood_fluid', 'minecraft:glass_bottle', 'butchercraft:blood_fluid_bottle'],
    () => {
      e.recipes.create.emptying(
        [Fluid.of('butchercraft:blood_fluid').withAmount(250), 'minecraft:glass_bottle'],
        ['butchercraft:blood_fluid_bottle']
      );
    }
  );
  run(
    ['butchercraft:blood_fluid_bottle', 'minecraft:glass_bottle', 'butchercraft:blood_fluid'],
    () => {
      e.recipes.create.filling('butchercraft:blood_fluid_bottle', [
        'minecraft:glass_bottle',
        Fluid.of('butchercraft:blood_fluid').withAmount(250),
      ]);
    }
  );
  run(
    [
      'createdelightcore:braised_intestines_in_brown_sauce',
      'butchercraft:cooked_tripe',
      'dumplings_delight:greenonion',
      'butchercraft:lard',
      'createdelightcore:vinegar',
      'minecraft:bowl',
    ],
    () => {
      e.recipes.create.sequenced_assembly(
        'createdelightcore:braised_intestines_in_brown_sauce',
        'butchercraft:cooked_tripe',
        [
          cd_step_cutting(iner, iner),
          cd_step_deploying(iner, iner, 'dumplings_delight:greenonion'),
          cd_step_deploying(iner, iner, 'butchercraft:lard'),
          cd_step_filling(iner, iner, 'createdelightcore:vinegar', 250),
          cd_step_deploying(iner, iner, 'minecraft:bowl'),
        ]
      );
    }
  );
  run(
    [
      'butchercraft:cooked_tripe',
      'dumplings_delight:greenonion',
      'butchercraft:lard',
      'vintagedelight:vinegar_bottle',
      'createdelightcore:braised_intestines_in_brown_sauce',
    ],
    () => {
      e.recipes.farmersdelight
        .cooking('meals', [
            'butchercraft:cooked_tripe',
            'dumplings_delight:greenonion',
            'butchercraft:lard',
            'vintagedelight:vinegar_bottle',
          ],
          'createdelightcore:braised_intestines_in_brown_sauce',
          1.0,
          200,
          'bowl'
        )
        .id('createdelightcore:cooking/braised_intestines_in_brown_sauce');
    }
  );
  run(
    [
      'createdelightcore:boiling_water_cabbage',
      'dumplings_delight:chinese_cabbage',
      'minecraft:bowl',
      'vintagedelight:salt_dust',
      'minecraft:water',
    ],
    () => {
      e.recipes.create.mixing('createdelightcore:boiling_water_cabbage', [
        'dumplings_delight:chinese_cabbage',
        'minecraft:bowl',
        'vintagedelight:salt_dust',
        Fluid.of('minecraft:water', 500),
      ]);
    }
  );
  run(
    [
      'dumplings_delight:chinese_cabbage',
      'vintagedelight:salt_dust',
      'minecraft:water_bucket',
      'createdelightcore:boiling_water_cabbage',
    ],
    () => {
      e.recipes.farmersdelight
        .cooking('meals', [
            'dumplings_delight:chinese_cabbage',
            'vintagedelight:salt_dust',
            'minecraft:water_bucket',
          ],
          'createdelightcore:boiling_water_cabbage',
          1.0,
          200,
          'bowl'
        )
        .id('createdelightcore:cooking/boiling_water_cabbage');
    }
  );
  run(['minecraft:slime_ball'], () => {
    e.recipes.create
      .splashing(
        ['minecraft:slime_ball', CreateItem.of('minecraft:slime_ball', 0.1)],
        Ingredient.of('#c:gelatin').subtract('minecraft:slime_ball')
      )
      .id('createdelightcore:splashing/gelatin');
  });
  run(['butchercraft:beef_roast'], () => {
    e.recipes.create
      .cutting('4x minecraft:beef', 'butchercraft:beef_roast')
      .id('createdelightcore:cutting/beef_roast');
  });
  run(['butchercraft:cooked_beef_roast'], () => {
    e.recipes.create
      .cutting('4x minecraft:cooked_beef', 'butchercraft:cooked_beef_roast')
      .id('createdelightcore:cutting/cooked_beef_roast');
  });
  run(['minecraft:beef'], () => {
    e.recipes.create
      .milling('4x butchercraft:ground_beef', 'minecraft:beef')
      .id('createdelightcore:milling/beef');
  });
  run(['minecraft:cooked_beef'], () => {
    e.recipes.create
      .milling('4x butchercraft:cooked_ground_beef', 'minecraft:cooked_beef')
      .id('createdelightcore:milling/cooked_beef');
  });
  run(['butchercraft:pork_roast'], () => {
    e.recipes.create
      .cutting('4x minecraft:porkchop', 'butchercraft:pork_roast')
      .id('createdelightcore:cutting/pork_roast');
  });
  run(['butchercraft:cooked_pork_roast'], () => {
    e.recipes.create
      .cutting('4x minecraft:cooked_porkchop', 'butchercraft:cooked_pork_roast')
      .id('createdelightcore:cutting/cooked_pork_roast');
  });
  run(['minecraft:porkchop'], () => {
    e.recipes.create
      .milling('4x butchercraft:ground_pork', 'minecraft:porkchop')
      .id('createdelightcore:milling/porkchop');
  });
  run(['minecraft:cooked_porkchop'], () => {
    e.recipes.create
      .milling('4x butchercraft:cooked_ground_pork', 'minecraft:cooked_porkchop')
      .id('createdelightcore:milling/cooked_porkchop');
  });
  run(['butchercraft:lamb_roast'], () => {
    e.recipes.create
      .cutting('4x minecraft:mutton', 'butchercraft:lamb_roast')
      .id('createdelightcore:cutting/lamb_roast');
  });
  run(['butchercraft:cooked_lamb_roast'], () => {
    e.recipes.create
      .cutting('4x minecraft:cooked_mutton', 'butchercraft:cooked_lamb_roast')
      .id('createdelightcore:cutting/cooked_lamb_roast');
  });
  run(['minecraft:mutton'], () => {
    e.recipes.create
      .milling('4x butchercraft:ground_lamb', 'minecraft:mutton')
      .id('createdelightcore:milling/mutton');
  });
  run(['minecraft:cooked_mutton'], () => {
    e.recipes.create
      .milling('4x butchercraft:cooked_ground_lamb', 'minecraft:cooked_mutton')
      .id('createdelightcore:milling/cooked_mutton');
  });
  run(['butchercraft:goat_roast'], () => {
    e.recipes.create
      .cutting('4x butchercraft:goat_chop', 'butchercraft:goat_roast')
      .id('createdelightcore:cutting/goat_roast');
  });
  run(['butchercraft:cooked_goat_roast'], () => {
    e.recipes.create
      .cutting('4x butchercraft:cooked_goat_chop', 'butchercraft:cooked_goat_roast')
      .id('createdelightcore:cutting/cooked_goat_roast');
  });
  run(['butchercraft:goat_chop'], () => {
    e.recipes.create
      .milling('4x butchercraft:ground_goat', 'butchercraft:goat_chop')
      .id('createdelightcore:milling/goat_chop');
  });
  run(['butchercraft:cooked_goat_chop'], () => {
    e.recipes.create
      .milling('4x butchercraft:cooked_ground_goat', 'butchercraft:cooked_goat_chop')
      .id('createdelightcore:milling/cooked_goat_chop');
  });
  run([], () => {
    e.recipes.kubejs;
  });
  run([], () => {
    e.recipes.create;
  });
  run(['butchercraft:cow_hide'], () => {
    e.recipes.create.cutting('8x minecraft:leather', 'butchercraft:cow_hide');
  });
  run(['butchercraft:pig_hide'], () => {
    e.recipes.create.cutting('6x minecraft:leather', 'butchercraft:pig_hide');
  });
  run(['butchercraft:sheep_hide'], () => {
    e.recipes.create.cutting('6x minecraft:leather', 'butchercraft:sheep_hide');
  });
  run(['butchercraft:goat_hide'], () => {
    e.recipes.create.cutting('6x minecraft:leather', 'butchercraft:goat_hide');
  });
  run(
    [
      'minecraft:bone_meal',
      'butchercraft:cow_skull_head_item',
      'butchercraft:sheep_skull_head_item',
      'butchercraft:pig_skull_head_item',
      'butchercraft:goat_skull_head_item',
    ],
    () => {
      e.recipes.create.crushing(
        ['4x minecraft:bone_meal', CreateItem.of('4x minecraft:bone_meal', 0.25)],
        [
          [
            'butchercraft:cow_skull_head_item',
            'butchercraft:sheep_skull_head_item',
            'butchercraft:pig_skull_head_item',
            'butchercraft:goat_skull_head_item',
          ],
        ]
      );
    }
  );
  run(
    [
      'minecraft:bone_meal',
      'butchercraft:chicken_skull_head_item',
      'butchercraft:rabbit_skull_head_item',
    ],
    () => {
      e.recipes.create.crushing(
        ['3x minecraft:bone_meal', CreateItem.of('2x minecraft:bone_meal', 0.25)],
        [['butchercraft:chicken_skull_head_item', 'butchercraft:rabbit_skull_head_item']]
      );
    }
  );
  run([], () => {
    e.recipes.create;
  });
  run(['ratatouille:mince_meat', 'butchercraft:blood_sausage_mix'], () => {
    // e.recipes.create.compacting(Fluid.of("ratatouille:mince_meat", 250), [
    //   "butchercraft:blood_sausage_mix",
    //   "#c:salt",
    // ]);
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
  add('butchercraft:carcass', [
    'butchercraft:cow_head_item',
    'butchercraft:sheep_head_item',
    'butchercraft:pig_head_item',
    'butchercraft:chicken_head_item',
    'butchercraft:goat_head_item',
    'butchercraft:rabbit_salt_head_item',
    'butchercraft:rabbit_splotched_head_item',
    'butchercraft:rabbit_white_head_item',
    'butchercraft:rabbit_black_head_item',
    'butchercraft:rabbit_brown_head_item',
    'butchercraft:rabbit_gold_head_item',
  ]);
  add('butchercraft:rabbit_carcass/carcass', [
    'butchercraft:black_rabbit_carcass',
    'butchercraft:brown_rabbit_carcass',
    'butchercraft:white_rabbit_carcass',
    'butchercraft:splotched_rabbit_carcass',
    'butchercraft:gold_rabbit_carcass',
    'butchercraft:salt_rabbit_carcass',
  ]);
  add('butchercraft:big_carcass', [
    'butchercraft:cow_carcass',
    'butchercraft:sheep_carcass',
    'butchercraft:pig_carcass',
    'butchercraft:goat_carcass',
  ]);
  add('butchercraft:small_carcass', ['butchercraft:chicken_carcass']);
});
