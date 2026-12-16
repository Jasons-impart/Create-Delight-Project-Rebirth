// priority: 900
// 由 CDR main 自动提取的增量（Alex's Cave）。每条配方都做存在性守卫，缺物品时静默跳过。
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

  run(['alexscavesup:purple_soda_bottle_rocket', 'alexscavesup:purple_soda_bottle'], () => {
    cd_deploy('alexscavesup:purple_soda_bottle_rocket', [
      'alexscavesup:purple_soda_bottle',
      '#createdelightcore:mint_candy',
    ]).id('createdelightcore:purple_soda_bottle_rocket');
  });
  run(['neapolitan:mint_candies', 'alexscavesup:peppermint_powder', 'create:honey'], () => {
    e.recipes.create
      .mixing('neapolitan:mint_candies', [
        'alexscavesup:peppermint_powder',
        '#minecraft:ice',
        Fluid.of('create:honey', 50),
      ])
      .id('createdelightcore:mint/mint_candies');
  });
  run(
    ['neapolitan:mint_candies', 'alexscavesup:peppermint_powder', 'minecraft:honey_bottle'],
    () => {
      e.recipes.kubejs
        .shapeless('neapolitan:mint_candies', [
          'alexscavesup:peppermint_powder',
          'minecraft:honey_bottle',
          '#minecraft:ice',
        ])
        .id('createdelightcore:mint/mint_candies_2');
    }
  );

  run(
    [
      'alexscavesup:block_of_frosted_chocolate',
      'alexscavesup:block_of_chocolate',
      'alexscavesup:block_of_frosting',
    ],
    () => {
      cd_deploy('alexscavesup:block_of_frosted_chocolate', [
        'alexscavesup:block_of_chocolate',
        'alexscavesup:block_of_frosting',
      ])
        .id('createdelightcore:block_of_frosted_chocolate')
        .keepIngredient('alexscavesup:block_of_frosting');
    }
  );

  run(['create_confectionery:gingerbread_block'], () => {
    e.recipes.minecraft.stonecutting(
      Item.of('6x alexscavesup:gingerbread_block'),
      'create_confectionery:gingerbread_block'
    );
  });

  run(['alexscavesup:galena', 'alexscavesup:energized_galena_neutral'], () => {
    e.recipes.create_new_age
      .energising('alexscavesup:galena', 'alexscavesup:energized_galena_neutral', 20000)
      .id('createdelightcore:energising/energized_galena_neutral');
  });

  run(['alexscavesup:heavyweight', 'createmetallurgy:steel_ingot'], () => {
    e.recipes.create.sequenced_assembly('alexscavesup:heavyweight', iner_3, [
      e.recipes.vintageimprovements.curving(iner_3, iner_3),
      cd_step_deploying(iner_3, iner_3, 'createmetallurgy:steel_ingot'),
    ]);
  });
  run(['alexscavesup:heart_of_iron', 'minecraft:iron_block'], () => {
    e.recipes.create.sequenced_assembly('alexscavesup:heart_of_iron', 'minecraft:iron_block', [
      e.recipes.vintageimprovements.turning(iner_4, iner_4),
      e.recipes.create_new_age.energising(iner_4, iner_4, 20000),
    ]);
  });

  run(
    [
      'alexscavesup:notor_gizmo',
      'createdelightcore:steel_sheet',
      'alexscavesup:raw_azure_neodymium',
      'alexscavesup:raw_scarlet_neodymium',
    ],
    () => {
      e.recipes.create.sequenced_assembly(
        'alexscavesup:notor_gizmo',
        'createdelightcore:steel_sheet',
        [
          cd_step_deploying(iner_5, iner_5, 'alexscavesup:raw_azure_neodymium'),
          cd_step_deploying(iner_5, iner_5, 'alexscavesup:raw_scarlet_neodymium'),
        ]
      );
    }
  );

  run(['createdelightcore:chorusslime', 'createdelightcore:slime'], () => {
    e.recipes.create
      .mixing(Fluid.of('createdelightcore:chorusslime', 90), [
        Fluid.of('createdelightcore:slime', 90),
        '#c:chorus_fruits',
      ])
      .id('createdelightcore:mixing/chorusslime');
  });

  run(
    [
      'createdelightcore:magnetic_mechanism',
      'vintageimprovements:vanadium_sheet',
      'createdelightcore:ferrouslime',
      'alexscavesup:scarlet_neodymium_ingot',
      'alexscavesup:azure_neodymium_ingot',
      'alexscavesup:tesla_bulb',
    ],
    () => {
      e.recipes.create.sequenced_assembly(
        'createdelightcore:magnetic_mechanism',
        'vintageimprovements:vanadium_sheet',
        [
          cd_step_filling(iner_6, iner_6, 'createdelightcore:ferrouslime', 90),
          cd_step_deploying(iner_6, iner_6, 'alexscavesup:scarlet_neodymium_ingot'),
          cd_step_deploying(iner_6, iner_6, 'alexscavesup:azure_neodymium_ingot'),
          cd_step_deploying(iner_6, iner_6, 'alexscavesup:tesla_bulb'),
        ]
      );
    }
  );

  run(
    [
      'createdieselgenerators:diesel',
      'createdieselgenerators:gasoline',
      'createdieselgenerators:crude_oil',
    ],
    () => {
      e.recipes.createdieselgenerators.distillation(
        [
          Fluid.of('createdieselgenerators:diesel', 20),
          Fluid.of('createdieselgenerators:gasoline', 20),
        ],
        Fluid.of('createdieselgenerators:crude_oil', 100),
        100
      );
    }
  );

  run(
    [
      'createdelightcore:lubricating_oil',
      'createdieselgenerators:diesel',
      'createdieselgenerators:gasoline',
      'createdelightcore:ethylene_fluid',
      'northstar:methane',
      'createdelightcore:light_crude_oil',
    ],
    () => {
      e.recipes.createdieselgenerators.distillation(
        [
          Fluid.of('createdelightcore:lubricating_oil', 20),
          Fluid.of('createdieselgenerators:diesel', 50),
          Fluid.of('createdieselgenerators:gasoline', 50),
          Fluid.of('createdelightcore:ethylene_fluid', 20),
          Fluid.of('northstar:methane', 20),
        ],
        Fluid.of('createdelightcore:light_crude_oil', 100),
        20
      );
    }
  );
  run(
    ['createdieselgenerators:ethanol', 'alexscavesup:acid', 'createdelightcore:ethylene_fluid'],
    () => {
      e.recipes.vintageimprovements.pressurizing(Fluid.of('createdieselgenerators:ethanol', 250), [
        Fluid.of('alexscavesup:acid', 50),
        Fluid.water(250),
        Fluid.of('createdelightcore:ethylene_fluid', 250),
      ]);
    }
  );
  run(
    ['createdelightcore:ethylene_fluid', 'c:sulfuric_acid', 'createdieselgenerators:ethanol'],
    () => {
      e.recipes.vintageimprovements.pressurizing(
        [Fluid.of('createdelightcore:ethylene_fluid', 250), Fluid.water(250)],
        [FluidIngredients('c:sulfuric_acid', 50), Fluid.of('createdieselgenerators:ethanol', 250)]
      );
    }
  );
  run(
    [
      'createdelightcore:lubricating_oil',
      'c:sulfuric_acid',
      'createdelightcore:ethylene_fluid',
      'vintageimprovements:vanadium_nugget',
    ],
    () => {
      e.recipes.vintageimprovements
        .pressurizing(
          Fluid.of('createdelightcore:lubricating_oil', 250),
          [
            FluidIngredients('c:sulfuric_acid', 100),
            Fluid.of('createdelightcore:ethylene_fluid', 250),
            'vintageimprovements:vanadium_nugget',
          ],
          500
        )
        .superheated()
        .id('createdelightcore:pressurizing/lubricating_oil');
    }
  );

  run(
    [
      'create_new_age:incomplete_fuel',
      'create_new_age:nuclear_fuel',
      'createdelightcore:steel_sheet',
      'createdelightcore:carbon_plate',
    ],
    () => {
      {
        let iner = 'create_new_age:incomplete_fuel';
        e.recipes.create
          .sequenced_assembly('create_new_age:nuclear_fuel', 'createdelightcore:steel_sheet', [
            e.recipes.vintageimprovements.curving(iner, iner),
            cd_step_deploying(iner, iner, 'createdelightcore:carbon_plate'),
            cd_step_deploying(iner, iner, '#createdelightcore:fisson_fuel'),
            cd_step_pressing(iner, iner),
          ])
          .loops(1)
          .transitionalItem(iner)
          .id('createdelightcore:thorium/nuclear_fuel');
      }
    }
  );
  run(['vintageimprovements:sulfur_dioxide', 'northstar:oxygen'], () => {
    e.recipes.vintageimprovements.pressurizing(
      Fluid.of('vintageimprovements:sulfur_dioxide', 1000),
      ['#c:dusts/sulfur', Fluid.of('northstar:oxygen', 500)]
    );
  });
  run(['vintageimprovements:sulfuric_acid', 'vintageimprovements:sulfur_dioxide'], () => {
    e.recipes.vintageimprovements.pressurizing(Fluid.of('vintageimprovements:sulfuric_acid', 500), [
      Fluid.water(500),
      Fluid.of('vintageimprovements:sulfur_dioxide', 500),
    ]);
  });

  run(
    [
      'bakeries:cut_cake_base',
      'alexscavesup:spelunkie',
      'alexscavesup:sulfur_dust',
      'cosmopolitan:cream',
    ],
    () => {
      {
        let iner = 'bakeries:cut_cake_base';
        e.recipes.create
          .sequenced_assembly('alexscavesup:spelunkie', iner, [
            cd_step_deploying(iner, iner, 'alexscavesup:sulfur_dust'),
            cd_step_filling(iner, iner, 'cosmopolitan:cream', 250),
            cd_step_pressing(iner, iner),
          ])
          .loops(1)
          .transitionalItem(iner)
          .id('createdelightcore:sequenced_assembly/spelunkie');
      }
    }
  );

  run(['create:iron_sheet'], () => {
    e.recipes.create.sequenced_assembly('3x alexscavesup:uranium_rod', iner_1, [
      e.recipes.createaddition.rolling(iner_1, iner_1),
      cd_step_deploying(iner_1, iner_1, 'create:iron_sheet'),
      cd_step_deploying(iner_1, iner_1, 'create:iron_sheet'),
      cd_step_cutting(iner_1, iner_1),
    ]);
  });

  run(['createdelightcore:radon', 'vintageimprovements:sulfuric_acid', 'alexscavesup:acid'], () => {
    e.recipes.vintageimprovements.pressurizing(
      [Fluid.of('createdelightcore:radon', 25), Fluid.of('vintageimprovements:sulfuric_acid', 25)],
      Fluid.of('alexscavesup:acid', 50)
    );
  });

  run(['alexscavesup:uranium_shard', 'alexscavesup:acid'], () => {
    e.recipes.vintageimprovements.pressurizing(
      CreateItem.of('1x alexscavesup:uranium_shard', 0.1),
      Fluid.of('alexscavesup:acid', 500),
      160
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
  add('alexscavesup:ferromagnetic_items', [
    'iceandfire:dragonsteel_fire_pickaxe',
    'iceandfire:dragonsteel_ice_pickaxe',
    'iceandfire:dragonsteel_lightning_pickaxe',
    'iceandfire:dragonsteel_fire_shovel',
    'iceandfire:dragonsteel_ice_shovel',
    'iceandfire:dragonsteel_lightning_shovel',
    'iceandfire:dragonsteel_fire_axe',
    'iceandfire:dragonsteel_ice_axe',
    'iceandfire:dragonsteel_lightning_axe',
    'iceandfire:dragonsteel_fire_sword',
    'iceandfire:dragonsteel_ice_sword',
    'iceandfire:dragonsteel_lightning_sword',
    'iceandfire:dragonsteel_fire_hoe',
    'iceandfire:dragonsteel_ice_hoe',
    'iceandfire:dragonsteel_lightning_hoe',
  ]);
  add('c:ingots/uranium', ['alexscavesup:uranium']);
  add('createdelightcore:candy_cane', ['alexscavesup:candy_cane']);
  add('c:gelatin', [
    'alexscavesup:gelatin_red',
    'alexscavesup:gelatin_green',
    'alexscavesup:gelatin_yellow',
    'alexscavesup:gelatin_blue',
    'alexscavesup:gelatin_pink',
    'butchercraft:gelatin',
  ]);
  add('create:upright_on_belt', [
    'alexscavesup:sulfur_bud_small',
    'alexscavesup:sulfur_bud_medium',
    'alexscavesup:sulfur_bud_large',
    'alexscavesup:sulfur_cluster',
  ]);
  add('create_new_age:magnet', [
    'alexscavesup:block_of_scarlet_neodymium',
    'alexscavesup:block_of_azure_neodymium',
  ]);
  add('alexscavesup:sweetish_fish', [
    'alexscavesup:sweetish_fish_blue',
    'alexscavesup:sweetish_fish_red',
    'alexscavesup:sweetish_fish_yellow',
    'alexscavesup:sweetish_fish_green',
    'alexscavesup:sweetish_fish_pink',
  ]);
  add('alexscavesup:ice_cream_scoop', [
    'alexscavesup:vanilla_ice_cream_scoop',
    'alexscavesup:chocolate_ice_cream_scoop',
    'alexscavesup:sweetberry_ice_cream_scoop',
  ]);
  add('alexscavesup:ice_cream', [
    'alexscavesup:vanilla_ice_cream',
    'alexscavesup:chocolate_ice_cream',
    'alexscavesup:sweetberry_ice_cream',
  ]);
  add('createdelightcore:fish_buckets', [
    'minecraft:cod_bucket',
    'minecraft:salmon_bucket',
    'minecraft:tropical_fish_bucket',
    'minecraft:pufferfish_bucket',
    'minecraft:axolotl_bucket',
    'alexsmobsup:lobster_bucket',
    'alexsmobsup:blobfish_bucket',
    'alexsmobsup:stradpole_bucket',
    'alexsmobsup:platypus_bucket',
    'alexsmobsup:frilled_shark_bucket',
    'alexsmobsup:mimic_octopus_bucket',
    'alexsmobsup:terrapin_bucket',
    'alexsmobsup:comb_jelly_bucket',
    'alexsmobsup:cosmic_cod_bucket',
    'alexsmobsup:devils_hole_pupfish_bucket',
    'alexsmobsup:small_catfish_bucket',
    'alexsmobsup:medium_catfish_bucket',
    'alexsmobsup:large_catfish_bucket',
    'alexsmobsup:flying_fish_bucket',
    'alexsmobsup:mudskipper_bucket',
    'alexsmobsup:triops_bucket',
    'alexscavesup:trilocaris_bucket',
    'alexscavesup:lanternfish_bucket',
    'alexscavesup:tripodfish_bucket',
    'alexscavesup:sea_pig_bucket',
    'crabbersdelight:crab_bucket',
  ]);
  add('createdelightcore:fisson_fuel', [
    'createdelightcore:enriched_uraniumdust',
    'create_new_age:radioactive_thorium',
  ]);
  add('createdelightcore:mint_candy', ['neapolitan:mint_candies', 'alexscavesup:frostmint']);
  add('alexscavesup:ice_cream_scoop', [
    'createdelightcore:strawberry_ice_cream_scoop',
    'createdelightcore:banana_ice_cream_scoop',
    'createdelightcore:mint_ice_cream_scoop',
    'createdelightcore:adzuki_ice_cream_scoop',
    'createdelightcore:pomegranate_ice_cream_scoop',
    'createdelightcore:lime_ice_cream_scoop',
  ]);
  add('curios:belt', ['alexscavesup:sack_of_sating']);
  add('c:dusts/sulfur', ['vintageimprovements:sulfur_chunk']);
  add('c:hidden_from_recipe_viewers', ['vintageimprovements:sulfur_trioxide']);
  add('minecraft:logs', ['alexscavesup:licoroot']);
  add('create_new_age:magnet', [
    'alexscavesup:block_of_scarlet_neodymium',
    'alexscavesup:block_of_azure_neodymium',
  ]);
  add('create_new_age:magnet/force_16', [
    'alexscavesup:block_of_scarlet_neodymium',
    'alexscavesup:block_of_azure_neodymium',
  ]);
  add('c:ice_cream_block', [
    'alexscavesup:vanilla_ice_cream',
    'alexscavesup:chocolate_ice_cream',
    'alexscavesup:sweetberry_ice_cream',
    'neapolitan:chocolate_ice_cream_block',
    'neapolitan:vanilla_ice_cream_block',
    'neapolitan:strawberry_ice_cream_block',
    'neapolitan:banana_ice_cream_block',
    'neapolitan:mint_ice_cream_block',
    'neapolitan:adzuki_ice_cream_block',
    'collectorsreap:lime_ice_cream_block',
    'collectorsreap:pomegranate_ice_cream_block',
    'collectorsreap:pink_dragon_fruit_ice_cream_block',
    'collectorsreap:lucuma_ice_cream_block',
    'cosmopolitan:apple_ice_cream_block',
    'cosmopolitan:carrot_ice_cream_block',
    'cosmopolitan:glow_berry_ice_cream_block',
    'cosmopolitan:enchanted_fruit_ice_cream_block',
    'cosmopolitan:chiseled_adzuki_ice_cream_block',
    'cosmopolitan:chiseled_banana_ice_cream_block',
    'cosmopolitan:chiseled_mint_ice_cream_block',
    'cosmopolitan:chiseled_vanilla_ice_cream_block',
    'cosmopolitan:chiseled_chocolate_ice_cream_block',
    'cosmopolitan:chiseled_strawberry_ice_cream_block',
    'seasonals:pumpkin_ice_cream_block',
    'seasonals:sweet_berry_ice_cream_block',
    'seasonals:beetroot_ice_cream_block',
  ]);
  add('c:molten_neodymium', [
    'createdelightcore:molten_scarlet_neodymium',
    'createdelightcore:molten_azure_neodymium',
  ]);
});
