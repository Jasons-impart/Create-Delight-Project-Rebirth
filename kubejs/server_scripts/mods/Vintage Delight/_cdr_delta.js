// priority: 900
// 由 CDR main 自动提取的增量（Vintage Delight）。每条配方都做存在性守卫，缺物品时静默跳过。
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
      'vintagedelight:stuffed_burrito',
      'culturaldelights:tortilla',
      'farmersdelight:beef_patty',
      'trailandtales_delight:cheese_slice',
    ],
    () => {
      e.recipes.kubejs
        .shapeless('vintagedelight:stuffed_burrito', [
          'culturaldelights:tortilla',
          'farmersdelight:beef_patty',
          'farmersdelight:cabbage',
          'farmersdelight:tomato',
          'trailandtales_delight:cheese_slice',
          '#mynethersdelight:hot_spice',
        ])
        .id('createdelightcore:stuffed_burrito');
    }
  );
  run(
    ['mynethersdelight:spicy_skewer', 'vintagedelight:ghost_pepper', 'minecraft:blaze_rod'],
    () => {
      e.recipes.kubejs
        .shapeless('mynethersdelight:spicy_skewer', [
          '#mynethersdelight:strider_meats',
          'vintagedelight:ghost_pepper',
          'minecraft:blaze_rod',
          'vintagedelight:ghost_pepper',
        ])
        .id('createdelightcore:crafting/spicy_skewer_2');
    }
  );
  run(
    [
      'minecraft:blaze_powder',
      'minecraft:nether_wart',
      'butchercraft:beef_stewmeat',
      'farmersrespite:blazing_chili',
      'minecraft:bowl',
    ],
    () => {
      e.recipes.farmersdelight
        .cooking('meals', [
            'minecraft:blaze_powder',
            '#mynethersdelight:hot_spice',
            'minecraft:nether_wart',
            'butchercraft:beef_stewmeat',
          ],
          'farmersrespite:blazing_chili',
          1.0,
          200,
          'minecraft:bowl'
        )
        .id('createdelightcore:cooking/blazing_chili');
    }
  );
  run(['bakeries:flour', 'vintagedelight:raw_oats'], () => {
    e.recipes.create
      .milling(CreateItem.of('bakeries:flour', 0.5), 'vintagedelight:raw_oats')
      .id('createdelightcore:integration/bakeries/milling/flour');
  });
  run(['ratatouille:raw_sausage'], () => {
    e.recipes.vintagedelight
      .fermenting(
        '5x createdelightcore:salami',
        [
          'ratatouille:raw_sausage',
          'ratatouille:raw_sausage',
          'ratatouille:raw_sausage',
          'ratatouille:raw_sausage',
          'ratatouille:raw_sausage',
          '#c:salt',
        ],
        5000
      )
      .id('createdelightcore:fermenting/salami');
  });
  run(['vintagedelight:cucumber_crate'], () => {
    e.recipes.kubejs
      .shapeless('vintagedelight:cucumber_crate', '9x vintagedelight:cucumber')
      .id('createdelightcore:cucumber_crate');
  });
  run(['vintagedelight:cucumber'], () => {
    e.recipes.vintagedelight
      .fermenting(
        '5x culturaldelights:pickle',
        [
          'vintagedelight:cucumber',
          'vintagedelight:cucumber',
          'vintagedelight:cucumber',
          'vintagedelight:cucumber',
          'vintagedelight:cucumber',
          '#c:salt',
        ],
        6000
      )
      .id('createdelightcore:fermenting/pickle_from_fermenting');
  });
  run(['culturaldelights:cut_cucumber'], () => {
    e.recipes.vintagedelight
      .fermenting(
        '5x culturaldelights:cut_pickle',
        [
          'culturaldelights:cut_cucumber',
          'culturaldelights:cut_cucumber',
          'culturaldelights:cut_cucumber',
          'culturaldelights:cut_cucumber',
          'culturaldelights:cut_cucumber',
          '#c:salt',
        ],
        3000
      )
      .id('createdelightcore:fermenting/cut_pickle_from_fermenting');
  });
  run(['bakeries:salt_water', 'vintagedelight:salt_dust'], () => {
    e.recipes.create.mixing(Fluid.of('bakeries:salt_water', 250), [
      Fluid.of('water', 250),
      'vintagedelight:salt_dust',
    ]);
  });
  run(['vintagedelight:salt_dust', 'bakeries:salt_water'], () => {
    e.recipes.create.mixing('vintagedelight:salt_dust', Fluid.of('bakeries:salt_water', 250));
  });
  run(['vintagedelight:salt_bucket', 'bakeries:salt_water_bucket'], () => {
    e.recipes.minecraft
      .smelting(Item.of('vintagedelight:salt_bucket'), 'bakeries:salt_water_bucket', 0.7, 200)
      .id('createdelightcore:salt_from_smelting');
  });
  run(['vintagedelight:salt_bucket'], () => {
    e.recipes.kubejs
      .shapeless('4x vintagedelight:salt_dust', 'vintagedelight:salt_bucket')
      .id('createdelightcore:salt_bucket_to_salt');
  });
  run(['create_bic_bit:raw_herring'], () => {
    e.recipes.vintagedelight
      .fermenting(
        '5x vintagedelight:surstromming',
        [
          'create_bic_bit:raw_herring',
          'create_bic_bit:raw_herring',
          'create_bic_bit:raw_herring',
          'create_bic_bit:raw_herring',
          'create_bic_bit:raw_herring',
          '#c:salt',
        ],
        2500
      )
      .id('createdelightcore:fermenting/surstromming_from_fermenting');
  });
  run(['minecraft:cod'], () => {
    e.recipes.vintagedelight
      .fermenting(
        '5x vintagedelight:salted_cod',
        [
          'minecraft:cod',
          'minecraft:cod',
          'minecraft:cod',
          'minecraft:cod',
          'minecraft:cod',
          '#c:salt',
        ],
        2500
      )
      .id('createdelightcore:salted_cod');
  });
  run(['minecraft:salmon'], () => {
    e.recipes.vintagedelight
      .fermenting(
        '5x vintagedelight:salted_salmon',
        [
          'minecraft:salmon',
          'minecraft:salmon',
          'minecraft:salmon',
          'minecraft:salmon',
          'minecraft:salmon',
          '#c:salt',
        ],
        2500
      )
      .id('createdelightcore:salted_salmon');
  });
  run(['vintagedelight:century_egg', 'minecraft:sniffer_egg'], () => {
    e.recipes.vintagedelight
      .fermenting(
        'vintagedelight:century_egg',
        ['minecraft:sniffer_egg', '#c:ash', '#c:salt'],
        72000
      )
      .id('createdelightcore:fermenting/century_egg_from_fermenting');
  });
  run(['vintagedelight:century_egg'], () => {
    e.recipes.vintagedelight
      .fermenting('vintagedelight:century_egg', ['#c:dragonegg', '#c:ash', '#c:salt'], 72000)
      .id('createdelightcore:fermenting/century_egg_from_dragonegg');
  });
  run(['vintagedelight:century_egg', 'alexsmobsup:emu_egg'], () => {
    e.recipes.vintagedelight
      .fermenting('vintagedelight:century_egg', ['alexsmobsup:emu_egg', '#c:ash', '#c:salt'], 72000)
      .id('createdelightcore:fermenting/century_egg_from_emu_egg');
  });
  run(['vintagedelight:pickled_pepper'], () => {
    e.recipes.vintagedelight
      .fermenting(
        '4x vintagedelight:kimchi',
        [
          '#createdelightcore:cabbage_leaves',
          '#createdelightcore:cabbage_leaves',
          '#createdelightcore:cabbage_leaves',
          '#createdelightcore:cabbage_leaves',
          '#c:salt',
          '#c:chilipepper',
        ],
        5000
      )
      .secondaryOutput('vintagedelight:pickled_pepper')
      .id('createdelightcore:fermenting/kimchi_from_fermenting');
  });
  run(
    [
      'minecraft:potion',
      'minecraft:water',
      'vintagedelight:ghost_pepper_seeds',
      'farmersdelight:rotten_tomato',
      'farmersdelight:milk_bottle',
      'minecraft:snowball',
      'minecraft:kelp',
    ],
    () => {
      e.recipes.vintagedelight
        .fermenting(
          Item.of('minecraft:potion', {
            'minecraft:potion_contents': {
              potion: 'minecraft:water',
              custom_color: 3937500,
              custom_effects: [
                { id: 'minecraft:fire_resistance', amplifier: 0, duration: 3600 },
                { id: 'minecraft:slowness', amplifier: 0, duration: 3600 },
              ],
            },
            'minecraft:custom_name': { text: 'Frost Fermenta', italic: false },
          }),
          [
            'vintagedelight:ghost_pepper_seeds',
            'farmersdelight:rotten_tomato',
            'farmersdelight:milk_bottle',
            'minecraft:snowball',
            'minecraft:kelp',
          ],
          600
        )
        .id('vintagedelight:fermenting/frost_fermenta');
    }
  );
  run(
    ['createdelightcore:nut_milk', 'minecraft:glass_bottle', 'vintagedelight:nut_milk_bottle'],
    () => {
      e.recipes.create
        .emptying(
          [Fluid.of('createdelightcore:nut_milk', 250), 'minecraft:glass_bottle'],
          'vintagedelight:nut_milk_bottle'
        )
        .id('createdelightcore:emptying/compat/vintagedelight/nut_milk_bottle');
    }
  );
  run(
    ['vintagedelight:nut_milk_bottle', 'createdelightcore:nut_milk', 'minecraft:glass_bottle'],
    () => {
      e.recipes.create
        .filling('vintagedelight:nut_milk_bottle', [
          Fluid.of('createdelightcore:nut_milk', 250),
          'minecraft:glass_bottle',
        ])
        .id('createdelightcore:filling/compat/vintagedelight/nut_milk_bottle');
    }
  );
  run(
    [
      'createdelightcore:nut_milk_bucket',
      'minecraft:bucket',
      'vintagedelight:nut_milk_bottle',
      'minecraft:glass_bottle',
    ],
    () => {
      e.recipes.kubejs
        .shapeless('createdelightcore:nut_milk_bucket', [
          '4x vintagedelight:nut_milk_bottle',
          'minecraft:bucket',
        ])
        .id('createdelightcore:nut_milk_bucket_from_bottles')
        .replaceIngredient('vintagedelight:nut_milk_bottle', 'minecraft:glass_bottle');
    }
  );
  run(['createdelightcore:nut_milk_bucket', 'minecraft:bucket'], () => {
    e.recipes.kubejs
      .shapeless('4x vintagedelight:nut_milk_bottle', [
        'createdelightcore:nut_milk_bucket',
        '4x minecraft:glass_bottle',
      ])
      .id('createdelightcore:nut_milk_bottle')
      .replaceIngredient('createdelightcore:nut_milk_bucket', 'minecraft:bucket');
  });
  run(['createdelightcore:nut_milk', 'minecraft:sugar'], () => {
    e.recipes.create
      .mixing(Fluid.of('createdelightcore:nut_milk', 250), [
        '2x vintagedelight:peanut',
        'minecraft:sugar',
      ])
      .heated()
      .id('createdelightcore:mixing/nut_milk');
  });
  run(
    ['vintagedelight:vinegar_mason_jar', 'vintagedelight:mason_jar', 'createdelightcore:vinegar'],
    () => {
      e.recipes.create.filling('vintagedelight:vinegar_mason_jar', [
        'vintagedelight:mason_jar',
        Fluid.of('createdelightcore:vinegar', 750),
      ]);
    }
  );
  run(
    ['vintagedelight:mason_jar', 'createdelightcore:vinegar', 'vintagedelight:vinegar_mason_jar'],
    () => {
      e.recipes.create.emptying(
        ['vintagedelight:mason_jar', Fluid.of('createdelightcore:vinegar', 750)],
        'vintagedelight:vinegar_mason_jar'
      );
    }
  );
  run(
    [
      'minecraft:slime_block',
      'alexscavesup:amber_curiosity',
      'vintagedelight:salt_block',
      'vintagedelight:vinegar_bottle',
    ],
    () => {
      e.recipes.vintagedelight.fermenting('3x alexscavesup:carmine_froglight', [
        'minecraft:slime_block',
        'minecraft:slime_block',
        'alexscavesup:amber_curiosity',
        '#c:dusts/redstone',
        'vintagedelight:salt_block',
        'vintagedelight:vinegar_bottle',
      ]);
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
  add('minecraft:logs', ['vintagedelight:magic_vine', 'vintagedelight:magic_vine_block']);
  add('c:stripped_logs', [
    'vintagedelight:stripped_magic_vine',
    'vintagedelight:stripped_magic_vine_block',
  ]);
  add('minecraft:planks', ['vintagedelight:vine_tile']);
  add('c:seeds', [
    'vintagedelight:oat_seeds',
    'vintagedelight:peanut',
    'vintagedelight:cucumber_seeds',
    'vintagedelight:ghost_pepper_seeds',
  ]);
});
