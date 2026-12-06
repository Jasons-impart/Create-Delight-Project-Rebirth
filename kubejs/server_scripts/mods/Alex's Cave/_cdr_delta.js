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
  run(
    ['alexscavesup:caramel_apple', 'create_confectionery:bar_of_caramel', 'minecraft:apple'],
    () => {
      e.recipes.kubejs
        .shapeless('alexscavesup:caramel_apple', [
          'create_confectionery:bar_of_caramel',
          'minecraft:apple',
        ])
        .id('createdelightcore:caramel_apple');
    }
  );
  run(['alexscavesup:caramel_apple', 'minecraft:apple', 'create_confectionery:caramel'], () => {
    e.recipes.create
      .filling('alexscavesup:caramel_apple', [
        'minecraft:apple',
        Fluid.of('create_confectionery:caramel', 250),
      ])
      .id('createdelightcore:filling/caramel_apple');
  });
  run(
    ['alexscavesup:purple_soda', 'alexscavesup:sprinkles', 'alexscavesup:peppermint_powder'],
    () => {
      e.recipes.create
        .mixing(Fluid.of('alexscavesup:purple_soda', 500), [
          Fluid.water(500),
          'alexscavesup:sprinkles',
          'alexscavesup:peppermint_powder',
        ])
        .id('createdelightcore:mixing/purple_honey_soda');
    }
  );
  run(
    ['alexscavesup:purple_soda_bottle', 'minecraft:glass_bottle', 'alexscavesup:purple_soda'],
    () => {
      e.recipes.create
        .filling('alexscavesup:purple_soda_bottle', [
          'minecraft:glass_bottle',
          Fluid.of('alexscavesup:purple_soda', 250),
        ])
        .id('createdelightcore:filling/purple_soda_bottle');
    }
  );
  run(
    ['minecraft:glass_bottle', 'alexscavesup:purple_soda', 'alexscavesup:purple_soda_bottle'],
    () => {
      e.recipes.create
        .emptying(
          ['minecraft:glass_bottle', Fluid.of('alexscavesup:purple_soda', 250)],
          'alexscavesup:purple_soda_bottle'
        )
        .id('createdelightcore:emptying/purple_soda_bottle');
    }
  );
  run(['alexscavesup:purple_soda_bottle_rocket', 'alexscavesup:purple_soda_bottle'], () => {
    cd_deploy('alexscavesup:purple_soda_bottle_rocket', [
        'alexscavesup:purple_soda_bottle',
        '#createdelightcore:mint_candy',
      ])
      .id('createdelightcore:purple_soda_bottle_rocket');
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
  run(['alexscavesup:frostmint', 'neapolitan:mint_candies'], () => {
    e.recipes.kubejs
      .shaped('alexscavesup:frostmint', ['AAA'], {
        A: 'neapolitan:mint_candies',
      })
      .id('createdelightcore:frostmint');
  });
  run(['alexscavesup:sweet_puff', 'cosmopolitan:cream', 'create_deepfried:berliner'], () => {
    e.recipes.create
      .filling('alexscavesup:sweet_puff', [
        Fluid.of('cosmopolitan:cream', 250),
        'create_deepfried:berliner',
      ])
      .id('createdelightcore:filling/sweet_puff_spinning');
  });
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
  run(['create_confectionery:black_chocolate', 'alexscavesup:block_of_chocolate'], () => {
    e.recipes.create
      .mixing(
        Fluid.of('create_confectionery:black_chocolate', 100),
        'alexscavesup:block_of_chocolate'
      )
      .heated()
      .id('createdelightcore:mixing/block_of_chocolate');
  });
  run(['alexscavesup:block_of_frosting'], () => {
    e.recipes.kubejs
      .shapeless('alexscavesup:block_of_frosting', '4x minecraft:sugar')
      .id('createdelightcore:block_of_frosting');
  });
  run(['alexscavesup:block_of_frosting'], () => {
    e.recipes.kubejs
      .shapeless('4x minecraft:sugar', 'alexscavesup:block_of_frosting')
      .id('createdelightcore:sugar');
  });
  run(
    [
      'alexscavesup:block_of_vanilla_frosting',
      'alexscavesup:block_of_frosting',
      'neapolitan:dried_vanilla_pods',
    ],
    () => {
      e.recipes.kubejs
        .shapeless('alexscavesup:block_of_vanilla_frosting', [
          'alexscavesup:block_of_frosting',
          'neapolitan:dried_vanilla_pods',
        ])
        .id('createdelightcore:block_of_vanilla_frosting');
    }
  );
  run(['alexscavesup:block_of_chocolate_frosting', 'alexscavesup:block_of_frosting'], () => {
    e.recipes.kubejs
      .shapeless('alexscavesup:block_of_chocolate_frosting', [
        'alexscavesup:block_of_frosting',
        '#c:bars/chocolate',
      ])
      .id('createdelightcore:block_of_chocolate_frosting');
  });
  run(['ratatouille:cake_base'], () => {
    e.recipes.create
      .compacting('ratatouille:cake_base', '3x alexscavesup:cake_layer')
      .heated()
      .id('createdelightcore:compacting/cake_base');
  });
  run(['ratatouille:cake_base'], () => {
    e.recipes.create
      .cutting('3x alexscavesup:cake_layer', 'ratatouille:cake_base')
      .id('createdelightcore:cutting/cake_layer');
  });
  run(['minecraft:cake', 'alexscavesup:block_of_frosting', 'alexscavesup:cake_layer'], () => {
    e.recipes.kubejs
      .shaped('minecraft:cake', ['AAA', 'BBB'], {
        A: 'alexscavesup:block_of_frosting',
        B: 'alexscavesup:cake_layer',
      })
      .id('createdelightcore:cake_from_cake_layer');
  });
  run(
    [
      'neapolitan:vanilla_cake',
      'alexscavesup:block_of_vanilla_frosting',
      'alexscavesup:cake_layer',
    ],
    () => {
      e.recipes.kubejs
        .shaped('neapolitan:vanilla_cake', ['AAA', 'BBB'], {
          A: 'alexscavesup:block_of_vanilla_frosting',
          B: 'alexscavesup:cake_layer',
        })
        .id('createdelightcore:vanilla_cake_from_cake_layer');
    }
  );
  run(
    [
      'neapolitan:chocolate_cake',
      'alexscavesup:block_of_chocolate_frosting',
      'alexscavesup:cake_layer',
    ],
    () => {
      e.recipes.kubejs
        .shaped('neapolitan:chocolate_cake', ['AAA', 'BBB'], {
          A: 'alexscavesup:block_of_chocolate_frosting',
          B: 'alexscavesup:cake_layer',
        })
        .id('createdelightcore:chocolate_cake_from_cake_layer');
    }
  );
  run(['alexscavesup:cookie_block'], () => {
    e.recipes.create
      .cutting('2x minecraft:cookie', 'alexscavesup:cookie_block')
      .id('createdelightcore:cutting/cookie_block');
  });
  run(['alexscavesup:candy_cane', 'neapolitan:mint_leaves'], () => {
    e.recipes.create.mixing('alexscavesup:candy_cane', [
      Fluid.water(250),
      '4x minecraft:sugar',
      'neapolitan:mint_leaves',
    ]);
  });
  run(['alexscavesup:sharpened_candy_cane'], () => {
    e.recipes.createmetallurgy
      .grinding('alexscavesup:sharpened_candy_cane', '#createdelightcore:candy_cane')
      .id('createdelightcore:grinding/sharpened_candy_cane');
  });
  run(['alexscavesup:sharpened_candy_cane'], () => {
    e.recipes.create.crushing(
      [
        Item.of('3x alexscavesup:peppermint_powder'),
        CreateItem.of('2x alexscavesup:peppermint_powder', 0.5),
      ],
      [['alexscavesup:sharpened_candy_cane', '#createdelightcore:candy_cane']]
    );
  });
  run(['create_confectionery:gingerbread_block'], () => {
    e.recipes.minecraft.stonecutting(
      Item.of('6x alexscavesup:gingerbread_block'),
      'create_confectionery:gingerbread_block'
    );
  });
  run(['alexscavesup:dough_block', 'farmersdelight:wheat_dough'], () => {
    e.recipes.create
      .compacting('alexscavesup:dough_block', 'farmersdelight:wheat_dough')
      .id('createdelightcore:compacting/dough_block');
  });
  run(['alexscavesup:licoroot_vine', 'alexscavesup:licoroot'], () => {
    e.recipes.create.crushing(
      [
        Item.of('alexscavesup:licoroot_vine'),
        CreateItem.of('alexscavesup:licoroot_vine', 0.25),
      ],
      'alexscavesup:licoroot'
    );
  });
  run(['alexscavesup:licoroot_sprout', 'alexscavesup:licoroot_vine', 'minecraft:sugar'], () => {
    e.recipes.create.item_application('alexscavesup:licoroot_sprout', [
      'alexscavesup:licoroot_vine',
      'minecraft:sugar',
    ]);
  });
  run(['alexscavesup:gingerbread_crumbs', 'alexscavesup:gingerbread_block'], () => {
    e.recipes.create.milling('alexscavesup:gingerbread_crumbs', 'alexscavesup:gingerbread_block');
  });
  run(
    ['minecraft:iron_nugget', 'vintageimprovements:vanadium_nugget', 'alexscavesup:galena'],
    () => {
      e.recipes.create
        .crushing(
          [
            CreateItem.of('minecraft:iron_nugget', 0.15),
            CreateItem.of('vintageimprovements:vanadium_nugget', 0.1),
          ],
          'alexscavesup:galena'
        )
        .id('createdelightcore:crushing/galena');
    }
  );
  run(
    [
      'alexscavesup:galena',
      'create_new_age:magnetite_block',
      'minecraft:deepslate',
      'minecraft:iron_nugget',
    ],
    () => {
      e.recipes.vintageimprovements
        .pressurizing(
          ['alexscavesup:galena', 'create_new_age:magnetite_block'],
          ['create_new_age:magnetite_block', 'minecraft:deepslate', 'minecraft:iron_nugget']
        )
        .heatRequirement('heated')
        .id('createdelightcore:pressurizing/galena');
    }
  );
  run(
    [
      'alexscavesup:galena',
      'create_new_age:magnetite_block',
      'minecraft:deepslate',
      'minecraft:iron_nugget',
    ],
    () => {
      e.recipes.create
        .mixing(
          ['alexscavesup:galena', 'create_new_age:magnetite_block'],
          ['create_new_age:magnetite_block', 'minecraft:deepslate', 'minecraft:iron_nugget'],
          5000
        )
        .id('createdelightcore:mixing/galena');
    }
  );
  run(['alexscavesup:galena', 'alexscavesup:energized_galena_neutral'], () => {
    e.recipes.create_new_age
      .energising('alexscavesup:galena', 'alexscavesup:energized_galena_neutral', 20000)
      .id('createdelightcore:energising/energized_galena_neutral');
  });
  run(
    [
      'minecraft:iron_nugget',
      'vintageimprovements:vanadium_nugget',
      'alexscavesup:raw_scarlet_neodymium',
      'alexscavesup:energized_galena_scarlet',
    ],
    () => {
      e.recipes.create
        .crushing(
          [
            CreateItem.of('minecraft:iron_nugget', 0.2),
            CreateItem.of('vintageimprovements:vanadium_nugget', 0.2),
            CreateItem.of('alexscavesup:raw_scarlet_neodymium', 0.15),
          ],
          'alexscavesup:energized_galena_scarlet'
        )
        .id('createdelightcore:crushing/energized_galena_scarlet');
    }
  );
  run(
    [
      'minecraft:iron_nugget',
      'vintageimprovements:vanadium_nugget',
      'alexscavesup:raw_azure_neodymium',
      'alexscavesup:energized_galena_azure',
    ],
    () => {
      e.recipes.create
        .crushing(
          [
            CreateItem.of('minecraft:iron_nugget', 0.2),
            CreateItem.of('vintageimprovements:vanadium_nugget', 0.2),
            CreateItem.of('alexscavesup:raw_azure_neodymium', 0.15),
          ],
          'alexscavesup:energized_galena_azure'
        )
        .id('createdelightcore:crushing/energized_galena_azure');
    }
  );
  run(
    [
      'minecraft:iron_nugget',
      'vintageimprovements:vanadium_nugget',
      'alexscavesup:raw_scarlet_neodymium',
      'alexscavesup:raw_azure_neodymium',
      'alexscavesup:energized_galena_neutral',
    ],
    () => {
      e.recipes.create
        .crushing(
          [
            CreateItem.of('minecraft:iron_nugget', 0.15),
            CreateItem.of('vintageimprovements:vanadium_nugget', 0.3),
            CreateItem.of('alexscavesup:raw_scarlet_neodymium', 0.05),
            CreateItem.of('alexscavesup:raw_azure_neodymium', 0.05),
          ],
          'alexscavesup:energized_galena_neutral'
        )
        .id('createdelightcore:crushing/energized_galena_neutral');
    }
  );
  run(
    [
      'createdelightcore:molten_scarlet_neodymium',
      'createmetallurgy:molten_iron',
      'alexscavesup:raw_scarlet_neodymium',
    ],
    () => {
      e.recipes.createmetallurgy
        .alloying(Fluid.of('createdelightcore:molten_scarlet_neodymium', 90), [
          Fluid.of('createmetallurgy:molten_iron', 180),
          'alexscavesup:raw_scarlet_neodymium',
          'alexscavesup:raw_scarlet_neodymium',
        ])
        .heatRequirement('superheated')
        .id('createdelightcore:alloying/molten_scarlet_neodymium');
    }
  );
  run(
    [
      'createdelightcore:molten_azure_neodymium',
      'createmetallurgy:molten_iron',
      'alexscavesup:raw_azure_neodymium',
    ],
    () => {
      e.recipes.createmetallurgy
        .alloying(Fluid.of('createdelightcore:molten_azure_neodymium', 90), [
          Fluid.of('createmetallurgy:molten_iron', 180),
          'alexscavesup:raw_azure_neodymium',
          'alexscavesup:raw_azure_neodymium',
        ])
        .heatRequirement('superheated')
        .id('createdelightcore:alloying/molten_azure_neodymium');
    }
  );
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
      'alexscavesup:telecore',
      'alexscavesup:raw_scarlet_neodymium',
      'minecraft:quartz',
      'alexscavesup:raw_azure_neodymium',
      'create_new_age:overcharged_iron_sheet',
    ],
    () => {
      e.recipes.kubejs.shaped('alexscavesup:telecore', ['ABC', ' D ', '   '], {
        A: 'alexscavesup:raw_scarlet_neodymium',
        B: 'minecraft:quartz',
        C: 'alexscavesup:raw_azure_neodymium',
        D: 'create_new_age:overcharged_iron_sheet',
      });
    }
  );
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
  run(
    ['alexscavesup:seeking_arrow', 'minecraft:arrow', 'alexscavesup:scarlet_neodymium_ingot'],
    () => {
      e.recipes.kubejs
        .shapeless('alexscavesup:seeking_arrow', [
          'minecraft:arrow',
          'alexscavesup:scarlet_neodymium_ingot',
        ])
        .id('createdelightcore:seeking_arrow');
    }
  );
  run(
    ['alexscavesup:seeking_arrow', 'minecraft:arrow', 'createdelightcore:molten_scarlet_neodymium'],
    () => {
      e.recipes.create
        .filling('alexscavesup:seeking_arrow', [
          'minecraft:arrow',
          Fluid.of('createdelightcore:molten_scarlet_neodymium', 10),
        ])
        .id('createdelightcore:filling/seeking_arrow');
    }
  );
  run(
    ['alexscavesup:seeking_arrow', 'minecraft:arrow', 'createdelightcore:molten_scarlet_neodymium'],
    () => {
      e.recipes.create
        .mixing('alexscavesup:seeking_arrow', [
          'minecraft:arrow',
          Fluid.of('createdelightcore:molten_scarlet_neodymium', 20),
        ])
        .id('createdelightcore:mixing/seeking_arrow');
    }
  );
  run(['alexscavesup:ferrouslime_ball', 'minecraft:slime_ball'], () => {
    e.recipes.create
      .mixing('alexscavesup:ferrouslime_ball', ['minecraft:slime_ball', '9x minecraft:iron_nugget'])
      .id('createdelightcore:mixing/ferrouslime_ball');
  });
  run(['createdelightcore:ferrouslime', 'createdelightcore:slime'], () => {
    e.recipes.create
      .mixing(Fluid.of('createdelightcore:ferrouslime', 90), [
        Fluid.of('createdelightcore:slime', 90),
        '9x minecraft:iron_nugget',
      ])
      .id('createdelightcore:mixing/ferrouslime');
  });
  run(['createdelightcore:chorusslime', 'createdelightcore:slime'], () => {
    e.recipes.create
      .mixing(Fluid.of('createdelightcore:chorusslime', 90), [
        Fluid.of('createdelightcore:slime', 90),
        '#c:chorus_fruits',
      ])
      .id('createdelightcore:mixing/chorusslime');
  });
  run(['alexscavesup:ferrouslime_ball', 'createdelightcore:ferrouslime'], () => {
    e.recipes.create
      .compacting('alexscavesup:ferrouslime_ball', Fluid.of('createdelightcore:ferrouslime', 90))
      .id('createdelightcore:compacting/ferrouslime');
  });
  run(['createdelightcore:ferrouslime', 'alexscavesup:ferrouslime_ball'], () => {
    e.recipes.create
      .mixing(Fluid.of('createdelightcore:ferrouslime', 90), 'alexscavesup:ferrouslime_ball')
      .heated()
      .id('createdelightcore:mixing/ferrouslime_melting');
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
  run(['alexscavesup:sea_glass_shards', 'alexscavesup:pearl'], () => {
    e.recipes.create.crushing(
      [
        '3x alexscavesup:sea_glass_shards',
        CreateItem.of('3x alexscavesup:sea_glass_shards', 0.5),
      ],
      'alexscavesup:pearl'
    );
  });
  run(['createdelightcore:uranium_dust', 'alexscavesup:uranium'], () => {
    e.recipes.create
      .crushing(
        [
          'createdelightcore:uranium_dust',
          CreateItem.of('createdelightcore:uranium_dust', 0.25),
        ],
        'alexscavesup:uranium'
      )
      .id('createdelightcore:crushing/uranium_dust');
  });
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
      'createdelightcore:light_crude_oil',
      'createmetallurgy:coke',
      'createdieselgenerators:crude_oil',
    ],
    () => {
      e.recipes.vintageimprovements.pressurizing(
        [Fluid.of('createdelightcore:light_crude_oil', 50), 'createmetallurgy:coke'],
        Fluid.of('createdieselgenerators:crude_oil', 100),
        60
      );
    }
  );
  run(
    [
      'createdelightcore:light_crude_oil',
      'northstar:carbon',
      'createdieselgenerators:crude_oil',
      'vintageimprovements:vanadium_nugget',
    ],
    () => {
      e.recipes.vintageimprovements.pressurizing(
        [Fluid.of('createdelightcore:light_crude_oil', 100), Fluid.of('northstar:carbon', 250)],
        [Fluid.of('createdieselgenerators:crude_oil', 100), 'vintageimprovements:vanadium_nugget'],
        30,
        1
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
    ['alexscavesup:polymer_plate', 'createdelightcore:ethylene_fluid', 'northstar:oxygen'],
    () => {
      e.recipes.vintageimprovements.pressurizing('alexscavesup:polymer_plate', [
        Fluid.of('createdelightcore:ethylene_fluid', 100),
        Fluid.of('northstar:oxygen', 100),
      ]);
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
    ['createdelightcore:depleted_uranium_dust', 'createdelightcore:slime', 'minecraft:mud'],
    () => {
      e.recipes.vintageimprovements.pressurizing('27x alexscavesup:toxic_paste', [
        'createdelightcore:depleted_uranium_dust',
        Fluid.of('createdelightcore:slime', 270),
        'minecraft:mud',
      ]);
    }
  );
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
  run(['alexscavesup:spelunkie', 'bakeries:cut_cake_base', 'alexscavesup:sulfur_dust'], () => {
    e.recipes.kubejs
      .shapeless('alexscavesup:spelunkie', [
        'bakeries:cut_cake_base',
        '#c:cream',
        'alexscavesup:sulfur_dust',
      ])
      .id('createdelightcore:spelunkie_manual_only');
  });
  run(['alexscavesup:block_of_uranium'], () => {
    e.recipes.kubejs
      .shapeless('alexscavesup:block_of_uranium', '9x createdelightcore:enriched_uraniumdust')
      .id('createdelightcore:block_of_uranium');
  });
  run(['alexscavesup:block_of_uranium'], () => {
    e.recipes.kubejs
      .shapeless('9x createdelightcore:enriched_uraniumdust', 'alexscavesup:block_of_uranium')
      .id('createdelightcore:uranium_from_block');
  });
  run(['create:iron_sheet'], () => {
    e.recipes.create.sequenced_assembly('3x alexscavesup:uranium_rod', iner_1, [
      e.recipes.createaddition.rolling(iner_1, iner_1),
      cd_step_deploying(iner_1, iner_1, 'create:iron_sheet'),
      cd_step_deploying(iner_1, iner_1, 'create:iron_sheet'),
      cd_step_cutting(iner_1, iner_1),
    ]);
  });
  run(
    [
      'alexscavesup:fissile_core',
      'create:iron_sheet',
      'createdelightcore:bleak_electron_tube',
      'createdelightcore:enriched_uraniumdust',
    ],
    () => {
      e.recipes.create
        .mechanical_crafting('alexscavesup:fissile_core', ['ABA', 'ACA', 'AAA'], {
          A: 'create:iron_sheet',
          B: 'createdelightcore:bleak_electron_tube',
          C: 'createdelightcore:enriched_uraniumdust',
        })
        .id('createdelightcore:compacting/nuclear_fissile_core');
    }
  );
  run(
    [
      'alexscavesup:nuclear_bomb',
      'createdelightcore:steel_sheet',
      'minecraft:tnt',
      'alexscavesup:block_of_uranium',
      'alexscavesup:fissile_core',
    ],
    () => {
      e.recipes.create
        .mechanical_crafting(
          'alexscavesup:nuclear_bomb',
          ['AAAAAAA', 'ABBBBBA', 'ABCCCBA', 'ABCDCBA', 'ABCCCBA', 'ABBBBBA', 'AAAAAAA'],
          {
            A: 'createdelightcore:steel_sheet',
            B: 'minecraft:tnt',
            C: 'alexscavesup:block_of_uranium',
            D: 'alexscavesup:fissile_core',
          }
        )
        .id('createdelightcore:nuclear_bomb');
    }
  );
  run(['createdelightcore:radon', 'vintageimprovements:sulfuric_acid', 'alexscavesup:acid'], () => {
    e.recipes.vintageimprovements.pressurizing(
      [Fluid.of('createdelightcore:radon', 25), Fluid.of('vintageimprovements:sulfuric_acid', 25)],
      Fluid.of('alexscavesup:acid', 50)
    );
  });
  run(
    [
      'createdelightcore:radon',
      'vintageimprovements:sulfuric_acid',
      'northstar:raw_glowstone_ore',
      'alexscavesup:acid',
      'northstar:enriched_glowstone_ore',
    ],
    () => {
      e.recipes.vintageimprovements.pressurizing(
        [
          Fluid.of('createdelightcore:radon', 250),
          Fluid.of('vintageimprovements:sulfuric_acid', 250),
          'northstar:raw_glowstone_ore',
        ],
        [Fluid.of('alexscavesup:acid', 500), 'northstar:enriched_glowstone_ore']
      );
    }
  );
  run(['alexscavesup:radon_bottle', 'minecraft:glass_bottle', 'createdelightcore:radon'], () => {
    e.recipes.create.filling('alexscavesup:radon_bottle', [
      'minecraft:glass_bottle',
      Fluid.of('createdelightcore:radon').withAmount(250),
    ]);
  });
  run(['minecraft:glass_bottle', 'createdelightcore:radon', 'alexscavesup:radon_bottle'], () => {
    e.recipes.create.emptying(
      ['minecraft:glass_bottle', Fluid.of('createdelightcore:radon').withAmount(250)],
      'alexscavesup:radon_bottle'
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
