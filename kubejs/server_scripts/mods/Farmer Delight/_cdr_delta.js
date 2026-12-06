// priority: 900
// 由 CDR main 自动提取的增量（Farmer Delight）。每条配方都做存在性守卫，缺物品时静默跳过。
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
      'createdelightcore:potato_stew_beef',
      'farmersdelight:stuffed_potato',
      'minecraft:potato',
      'c:milk',
    ],
    () => {
      {
        let iner = 'createdelightcore:potato_stew_beef';
        e.recipes.create
          .sequenced_assembly('farmersdelight:stuffed_potato', 'minecraft:potato', [
            cd_step_deploying(iner, iner, '#c:beef/cooked'),
            e.recipes.create.filling(iner, [iner, FluidIngredients('c:milk', 50)]),
          ])
          .loops(1)
          .transitionalItem(iner)
          .id('createdelightcore:stuffed_potato');
      }
    }
  );
  run(['farmersdelight:milk_bottle', 'minecraft:milk'], () => {
    e.recipes.create
      .filling('farmersdelight:milk_bottle', [Fluid.of('minecraft:milk', 250), 'glass_bottle'])
      .id('createdelightcore:filling/compat/farmersdelight/milk_bottle');
  });
  run(['createdelightcore:raw_pie_crust', 'createdelightcore:puff_pastry'], () => {
    e.recipes.bakeries.dough_crafting_table(
      'createdelightcore:raw_pie_crust',
      'createdelightcore:puff_pastry',
      1
    );
  });
  run(['createdelightcore:raw_pie_crust', 'createdelightcore:puff_pastry'], () => {
    e.recipes.vintageimprovements
      .curving('createdelightcore:raw_pie_crust', 'createdelightcore:puff_pastry')
      .id('createdelightcore:curving/raw_pie_crust');
  });
  run(
    [
      'farmersdelight:pie_crust',
      'createdelightcore:unbake_tarte_lune',
      'minecraft:allium',
      'minecraft:cornflower',
      'farmersdelight:rice',
      'trailandtales_delight:cheese_slice',
      'youkaishomecoming:tarte_lune',
    ],
    () => {
      {
        let iner = 'farmersdelight:pie_crust';
        e.recipes.create
          .sequenced_assembly('createdelightcore:unbake_tarte_lune', iner, [
            cd_step_deploying(iner, iner, 'minecraft:allium'),
            cd_step_deploying(iner, iner, 'minecraft:cornflower'),
            cd_step_deploying(iner, iner, 'farmersdelight:rice'),
            cd_step_deploying(iner, iner, 'trailandtales_delight:cheese_slice'),
          ])
          .loops(1)
          .transitionalItem(iner)
          .id('createdelightcore:sequenced_assembly/unbake_tarte_lune');
        e.recipes.kubejs
          .shapeless('createdelightcore:unbake_tarte_lune', [
            'minecraft:cornflower',
            'minecraft:allium',
            'minecraft:cornflower',
            'farmersdelight:rice',
            'farmersdelight:pie_crust',
            'trailandtales_delight:cheese_slice',
          ])
          .id('createdelightcore:shapeless/unbake_tarte_lune_manual_only');
        baking(
          e,
          'createdelightcore:unbake_tarte_lune',
          'youkaishomecoming:tarte_lune',
          1,
          'food',
          200
        );
      }
    }
  );
  run(
    [
      'farmersdelight:pie_crust',
      'createdelightcore:unbake_cherry_cheese_pie',
      'trailandtales_delight:cherry_petal',
      'trailandtales_delight:cheese_slice',
      'trailandtales_delight:cherry_cheese_slice',
      'trailandtales_delight:cherry_cheese_pie',
    ],
    () => {
      {
        let iner = 'farmersdelight:pie_crust';
        e.recipes.create
          .sequenced_assembly('createdelightcore:unbake_cherry_cheese_pie', iner, [
            cd_step_deploying(iner, iner, 'trailandtales_delight:cherry_petal'),
            cd_step_deploying(iner, iner, 'trailandtales_delight:cheese_slice'),
          ])
          .loops(1)
          .transitionalItem(iner)
          .id('createdelightcore:sequenced_assembly/unbake_cherry_cheese_pie_1');
        e.recipes.kubejs
          .shapeless('createdelightcore:unbake_cherry_cheese_pie', [
            'trailandtales_delight:cherry_petal',
            'trailandtales_delight:cherry_petal',
            'trailandtales_delight:cherry_petal',
            'trailandtales_delight:cheese_slice',
            'farmersdelight:pie_crust',
            'trailandtales_delight:cheese_slice',
          ])
          .id('createdelightcore:shapeless/unbake_cherry_cheese_pie_1_manual_only');
        cd_deploy('createdelightcore:unbake_cherry_cheese_pie', [
            'farmersdelight:pie_crust',
            'trailandtales_delight:cherry_cheese_slice',
          ])
          .id('createdelightcore:sequenced_assembly/unbake_cherry_cheese_pie_2');
        e.recipes.kubejs
          .shapeless('createdelightcore:unbake_cherry_cheese_pie', [
            'trailandtales_delight:cherry_cheese_slice',
            'trailandtales_delight:cherry_cheese_slice',
            'farmersdelight:pie_crust',
          ])
          .id('createdelightcore:shapeless/unbake_cherry_cheese_pie_2_manual_only');
        baking(
          e,
          'createdelightcore:unbake_cherry_cheese_pie',
          'trailandtales_delight:cherry_cheese_pie',
          1,
          'food',
          200
        );
        e.recipes.kubejs
          .shapeless(
            'trailandtales_delight:cherry_cheese_pie',
            '4x trailandtales_delight:cherry_cheese_pie_slice'
          )
          .id('createdelightcore:shapeless/unbake_cherry_cheese_pie');
      }
    }
  );
  run(
    [
      'farmersdelight:pie_crust',
      'createdelightcore:unbake_chocolate_pie',
      'create:chocolate',
      'cosmopolitan:cream',
      'create:bar_of_chocolate',
      'farmersdelight:chocolate_pie',
    ],
    () => {
      {
        let iner = 'farmersdelight:pie_crust';
        e.recipes.create
          .sequenced_assembly('createdelightcore:unbake_chocolate_pie', iner, [
            cd_step_filling(iner, iner, 'create:chocolate', 250),
            cd_step_filling(iner, iner, 'cosmopolitan:cream', 250),
          ])
          .loops(1)
          .transitionalItem(iner)
          .id('createdelightcore:sequenced_assembly/unbake_chocolate_pie_1');
        e.recipes.create
          .sequenced_assembly('createdelightcore:unbake_chocolate_pie', iner, [
            cd_step_deploying(iner, iner, 'create:bar_of_chocolate'),
            cd_step_deploying(iner, iner, '#c:cream'),
          ])
          .loops(1)
          .transitionalItem(iner)
          .id('createdelightcore:sequenced_assembly/unbake_chocolate_pie_2');
        e.recipes.kubejs
          .shapeless('createdelightcore:unbake_chocolate_pie', [
            '#c:cream',
            'create:bar_of_chocolate',
            'farmersdelight:pie_crust',
          ])
          .id('createdelightcore:shapeless/unbake_chocolate_pie_manual_only');
        baking(
          e,
          'createdelightcore:unbake_chocolate_pie',
          'farmersdelight:chocolate_pie',
          1,
          'food',
          200
        );
      }
    }
  );
  run(
    [
      'farmersdelight:pie_crust',
      'createdelightcore:unbake_water_pie',
      'minecraft:sugar',
      'minecraft:water_bucket',
      'cosmopolitan:water_pie',
    ],
    () => {
      {
        let iner = 'farmersdelight:pie_crust';
        e.recipes.create
          .sequenced_assembly('createdelightcore:unbake_water_pie', iner, [
            cd_step_deploying(iner, iner, '#c:flour'),
            cd_step_deploying(iner, iner, 'minecraft:sugar'),
            e.recipes.create.filling(iner, [iner, Fluid.water(250)]),
          ])
          .loops(1)
          .transitionalItem(iner)
          .id('createdelightcore:sequenced_assembly/unbake_water_pie');
        e.recipes.kubejs
          .shapeless('createdelightcore:unbake_water_pie', [
            '#c:flour',
            'minecraft:water_bucket',
            '#c:flour',
            'minecraft:sugar',
            'farmersdelight:pie_crust',
            'minecraft:sugar',
          ])
          .id('createdelightcore:shapeless/unbake_water_pie_manual_only');
        baking(e, 'createdelightcore:unbake_water_pie', 'cosmopolitan:water_pie', 1, 'food', 200);
      }
    }
  );
  run(['bakeries:cream_pumpkin_pie', 'cosmopolitan:cream', 'minecraft:pumpkin_pie'], () => {
    e.recipes.create
      .filling('bakeries:cream_pumpkin_pie', [
        Fluid.of('cosmopolitan:cream', 250),
        'minecraft:pumpkin_pie',
      ])
      .id('createdelightcore:filling/cream_pumpkin_pie');
  });
  run(['bakeries:cream_pumpkin_pie', 'minecraft:pumpkin_pie'], () => {
    cd_deploy('bakeries:cream_pumpkin_pie', ['minecraft:pumpkin_pie', '#c:cream'])
      .id('createdelightcore:deploying/cream_pumpkin_pie');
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
  add('createdelightcore:sculk_food_root', ['minecraft:sculk_catalyst', 'minecraft:sculk']);
  add('createdelightcore:raw_pie', ['bakeries:cream_pumpkin_pie_dough']);
  add('c:popcorn', ['corn_delight:caramel_popcorn']);
  add('neapolitan:vanilla', ['neapolitan:dried_vanilla_pods']);
  add('c:salad_ingredients/cabbage', [
    'dumplings_delight:chinese_cabbage',
    'dumplings_delight:chinese_cabbage_leaf',
  ]);
  add('c:vegetables/cabbage', [
    'dumplings_delight:chinese_cabbage',
    'dumplings_delight:chinese_cabbage_leaf',
  ]);
  add('c:crops/cabbage', [
    'dumplings_delight:chinese_cabbage',
    'dumplings_delight:chinese_cabbage_leaf',
  ]);
  add('createdelightcore:cabbage_leaves', [
    'dumplings_delight:chinese_cabbage_leaf',
    'farmersdelight:cabbage_leaf',
  ]);
  add('culturaldelights:all_eggplants', ['festival_delicacies:eggplant']);
  add('culturaldelights:regular_eggplants', ['festival_delicacies:eggplant']);
  add('c:vegetables/eggplant', ['culturaldelights:eggplant', 'culturaldelights:cut_eggplant']);
  add('c:crops/eggplant', ['culturaldelights:eggplant', 'culturaldelights:cut_eggplant']);
  add('c:meat/raw', [
    'farmersdelight:chicken_cuts',
    'farmersdelight:mutton_chops',
    'mynethersdelight:hoglin_loin',
    'minecraft:beef',
    'minecraft:mutton',
    'minecraft:chicken',
    'minecraft:rabbit',
    'alexsdelight:bison_mince',
    'alexsmobsup:kangaroo_meat',
    'alexsdelight:kangaroo_shank',
    'alexsdelight:loose_moose_rib',
    'alexsdelight:raw_bunfungus_drumstick',
    'alexsdelight:raw_bison',
    'alexsdelight:raw_bunfungus',
    'farmersdelight:minced_beef',
    'silentsdelight:warden_heart',
    'silentsdelight:minced_warden_heart',
    'silentsdelight:minced_warden_heart',
    'casualnessdelight:raw_donkey_meat',
    'luncheonmeatsdelight:minced_pork',
    'minersdelight:arthropod',
  ]);
  add('c:meat/processed/raw/beef', [
    'alexsdelight:bison_mince',
    'farmersdelight:minced_beef',
    'butchercraft:beef_scraps',
    'butchercraft:ground_beef',
    'butchercraft:cubed_beef',
    'butchercraft:beef_stewmeat',
  ]);
  add('c:meat/processed/raw/pork', [
    'butchercraft:pork_scraps',
    'butchercraft:ground_pork',
    'butchercraft:cubed_pork',
    'butchercraft:pork_stewmeat',
    'farmersdelight:bacon',
    'luncheonmeatsdelight:minced_pork',
  ]);
  add('c:meat/processed/raw/chicken', [
    'farmersdelight:chicken_cuts',
    'butchercraft:chicken_scraps',
    'butchercraft:ground_chicken',
    'butchercraft:cubed_chicken',
    'butchercraft:chicken_stewmeat',
  ]);
  add('c:meat/processed/raw/rabbit', [
    'butchercraft:rabbit_scraps',
    'butchercraft:ground_rabbit',
    'butchercraft:cubed_rabbit',
    'butchercraft:rabbit_stewmeat',
  ]);
  add('c:meat/processed/raw/lamb', [
    'butchercraft:lamb_scraps',
    'butchercraft:ground_lamb',
    'butchercraft:cubed_lamb',
    'butchercraft:lamb_stewmeat',
  ]);
  add('c:meat/processed/raw/goat', [
    'butchercraft:goat_scraps',
    'butchercraft:ground_goat',
    'butchercraft:cubed_goat',
    'butchercraft:goat_stewmeat',
  ]);
  add('mynethersdelight:curry_meats', ['ratatouille:raw_sausage']);
  add('c:beef/cooked', ['minecraft:cooked_beef', 'farmersdelight:beef_patty']);
  add('c:milk/milk_bottle', ['vintagedelight:nut_milk_bottle']);
  add('c:cheese', ['trailandtales_delight:cheese_slice']);
  add('culturaldelights:cucumbers', ['vintagedelight:cucumber']);
  add('c:crops', ['vintagedelight:cucumber']);
  add('c:vegetables/cucumber', ['culturaldelights:cut_cucumber']);
  add('c:cucumber', ['culturaldelights:cut_cucumber']);
  add('c:pickle', ['culturaldelights:pickle', 'culturaldelights:cut_pickle']);
  add('c:seeds/corn', ['culturaldelights:corn_kernels']);
  add('c:crops', ['kinetic_pixel:graycotton']);
  add('c:crops/graycotton', ['kinetic_pixel:graycotton']);
  add('c:seeds', ['createdelightcore:graycotton_seed']);
  add('c:seeds/graycotton', ['createdelightcore:graycotton_seed']);
  add('c:sausage/cooked', [
    'ratatouille:sausage',
    'createdelightcore:salami',
    'butchercraft:cooked_blood_sausage',
    'dungeonsdelight:cooked_snifferwurst',
  ]);
  add('c:sausage/raw', [
    'ratatouille:raw_sausage',
    'butchercraft:blood_sausage',
    'dungeonsdelight:snifferwurst',
  ]);
  add('mynethersdelight:hot_spice', ['vintagedelight:ghost_pepper']);
});
