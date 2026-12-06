// priority: 900
// 由 CDR main 自动提取的增量（mbd2）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['createdelightcore:andesite_export_bus', 'createdelightcore:andesite_import_bus'], () => {
    e.recipes.kubejs.shapeless(
      'createdelightcore:andesite_export_bus',
      'createdelightcore:andesite_import_bus'
    );
  });
  run(['createdelightcore:andesite_import_bus', 'createdelightcore:andesite_export_bus'], () => {
    e.recipes.kubejs.shapeless(
      'createdelightcore:andesite_import_bus',
      'createdelightcore:andesite_export_bus'
    );
  });
  run(['createdelightcore:steel_export_bus', 'createdelightcore:steel_import_bus'], () => {
    e.recipes.kubejs.shapeless(
      'createdelightcore:steel_export_bus',
      'createdelightcore:steel_import_bus'
    );
  });
  run(['createdelightcore:steel_import_bus', 'createdelightcore:steel_export_bus'], () => {
    e.recipes.kubejs.shapeless(
      'createdelightcore:steel_import_bus',
      'createdelightcore:steel_export_bus'
    );
  });
  run(
    ['createdelightcore:forged_steel_export_bus', 'createdelightcore:forged_steel_import_bus'],
    () => {
      e.recipes.kubejs.shapeless(
        'createdelightcore:forged_steel_export_bus',
        'createdelightcore:forged_steel_import_bus'
      );
    }
  );
  run(
    ['createdelightcore:forged_steel_import_bus', 'createdelightcore:forged_steel_export_bus'],
    () => {
      e.recipes.kubejs.shapeless(
        'createdelightcore:forged_steel_import_bus',
        'createdelightcore:forged_steel_export_bus'
      );
    }
  );
  run(
    [
      'createdelightcore:hydropower_station',
      'ae2:sky_stone_brick',
      'ae2:fluix_crystal',
      'minecraft:quartz',
      'vintageimprovements:redstone_module',
    ],
    () => {
      e.recipes.create.mechanical_crafting(
        'createdelightcore:hydropower_station',
        ['AAAAA', 'ABBCA', 'ABDCA', 'ABCCA', 'AAAAA'],
        {
          A: 'ae2:sky_stone_brick',
          B: 'ae2:fluix_crystal',
          C: 'minecraft:quartz',
          D: 'vintageimprovements:redstone_module',
        }
      );
    }
  );
  run(['createdelightcore:wooden_fan', 'create:large_water_wheel'], () => {
    e.recipes.create.mechanical_crafting(
      'createdelightcore:wooden_fan',
      [' A A ', 'ABBBA', ' BCB ', 'ABBBA', ' A A '],
      {
        A: '#minecraft:wooden_slabs',
        B: '#minecraft:logs',
        C: 'create:large_water_wheel',
      }
    );
  });
  run(
    [
      'createdelightcore:steel_fan',
      'createdelightcore:steel_sheet',
      'ae2:sky_dust',
      'createdelightcore:wooden_fan',
    ],
    () => {
      e.recipes.create.mechanical_crafting(
        'createdelightcore:steel_fan',
        [' A A ', 'ABBBA', ' BCB ', 'ABBBA', ' A A '],
        {
          A: 'createdelightcore:steel_sheet',
          B: 'ae2:sky_dust',
          C: 'createdelightcore:wooden_fan',
        }
      );
    }
  );
  run(
    [
      'createdelightcore:steel_fan',
      'createdelightcore:forge_steel_fan',
      'ae2:sky_dust',
      'createdelightcore:molten_forged_steel',
    ],
    () => {
      {
        let iner = 'createdelightcore:steel_fan';
        e.recipes.create
          .sequenced_assembly('createdelightcore:forge_steel_fan', iner, [
            cd_step_deploying(iner, iner, 'ae2:sky_dust'),
            e.recipes.create.filling(iner, [
              iner,
              Fluid.of('createdelightcore:molten_forged_steel', 90),
            ]),
            cd_step_pressing(iner, iner),
          ])
          .transitionalItem(iner)
          .loops(4)
          .id('createdelightcore:sequenced_assembly/forge_steel_fan');
      }
    }
  );
  run(
    [
      'createdelightcore:forge_steel_fan',
      'createdelightcore:dragon_steel_fan',
      'ae2:sky_dust',
      'createdelightcore:molten_dragon_steel',
    ],
    () => {
      {
        let iner = 'createdelightcore:forge_steel_fan';
        e.recipes.create
          .sequenced_assembly('createdelightcore:dragon_steel_fan', iner, [
            cd_step_deploying(iner, iner, 'ae2:sky_dust'),
            e.recipes.create.filling(iner, [
              iner,
              FluidIngredients('createdelightcore:molten_dragon_steel', 90),
            ]),
            cd_step_pressing(iner, iner),
          ])
          .transitionalItem(iner)
          .loops(4)
          .id('createdelightcore:sequenced_assembly/dragon_steel_fan');
      }
    }
  );
  run(
    [
      'createdelightcore:alloy_electric_furnace',
      'northstar:circuit',
      'createmetallurgy:industrial_crucible',
      'vintageimprovements:redstone_module',
      'create:sturdy_sheet',
    ],
    () => {
      e.recipes.create.mechanical_crafting(
        'createdelightcore:alloy_electric_furnace',
        ['ABBBA', 'ACCCA', 'ADEDA', 'AFFFA', 'AAAAA'],
        {
          A: '#c:plates/steel',
          B: '#c:plates/bronze',
          C: 'northstar:circuit',
          D: 'createmetallurgy:industrial_crucible',
          E: 'vintageimprovements:redstone_module',
          F: 'create:sturdy_sheet',
        }
      );
    }
  );
  run(
    [
      'createdelightcore:life_matter_injector',
      'create:brass_sheet',
      'create:brass_funnel',
      'create:brass_casing',
      'createdelightcore:quality_absorber',
      'vintageimprovements:centrifuge',
    ],
    () => {
      e.recipes.kubejs
        .shaped('createdelightcore:life_matter_injector', ['ABA', 'CDC', 'AEA'], {
          A: 'create:brass_sheet',
          B: 'create:brass_funnel',
          C: 'create:brass_casing',
          D: 'createdelightcore:quality_absorber',
          E: 'vintageimprovements:centrifuge',
        })
        .id('createdelightcore:life_matter_injector');
    }
  );
  run(
    [
      'createdelightcore:big_centrifuge',
      'createdelightcore:steel_casing',
      'createdelightcore:magnetic_mechanism',
      'alexscavesup:azure_neodymium_ingot',
      'alexscavesup:scarlet_neodymium_ingot',
      'alexscavesup:heart_of_iron',
      'northstar:circuit',
    ],
    () => {
      e.recipes.create
        .mechanical_crafting(
          'createdelightcore:big_centrifuge',
          ['AABAA', 'ACCDA', 'FCEDF', 'ACDDA', 'AABAA'],
          {
            A: 'createdelightcore:steel_casing',
            B: 'createdelightcore:magnetic_mechanism',
            C: 'alexscavesup:azure_neodymium_ingot',
            D: 'alexscavesup:scarlet_neodymium_ingot',
            E: 'alexscavesup:heart_of_iron',
            F: 'northstar:circuit',
          }
        )
        .id('createdelightcore:mechanical_crafting/big_centrifuge');
    }
  );
  run(
    [
      'createdelightcore:centrifuge_rotor',
      'northstar:titanium_sheet',
      'vintageimprovements:centrifuge',
    ],
    () => {
      e.recipes.create
        .mechanical_crafting(
          'createdelightcore:centrifuge_rotor',
          [' A A ', 'ABABA', ' ACA ', 'ABABA', ' A A '],
          {
            A: 'northstar:titanium_sheet',
            B: '#c:spring/over_1000',
            C: 'vintageimprovements:centrifuge',
          }
        )
        .id('createdelightcore:mechanical_crafting/centrifuge_rotor');
    }
  );
  run(
    [
      'createdelightcore:fission_fuel_assembly',
      'create_new_age:reactor_casing',
      'alexscavesup:uranium_rod',
      'alexscavesup:fissile_core',
    ],
    () => {
      e.recipes.create
        .mechanical_crafting(
          'createdelightcore:fission_fuel_assembly',
          ['AAAAA', 'ABCBA', 'ABCBA', 'AAAAA'],
          {
            A: 'create_new_age:reactor_casing',
            B: 'alexscavesup:uranium_rod',
            C: 'alexscavesup:fissile_core',
          }
        )
        .id('createdelightcore:mechanical_crafting/fission_fuel_assembly');
    }
  );
  run(
    [
      'createdelightcore:fission_reactor',
      'create_new_age:reactor_casing',
      'northstar:circuit',
      'alexscavesup:fissile_core',
      'northstar:advanced_circuit',
      'vintageimprovements:redstone_module',
    ],
    () => {
      e.recipes.create
        .mechanical_crafting(
          'createdelightcore:fission_reactor',
          ['AAAAA', 'ABCBA', 'ADEDA', 'ABCBA', 'AAAAA'],
          {
            A: 'create_new_age:reactor_casing',
            B: 'northstar:circuit',
            C: 'alexscavesup:fissile_core',
            D: 'northstar:advanced_circuit',
            E: 'vintageimprovements:redstone_module',
          }
        )
        .id('createdelightcore:mechanical_crafting/fission_reactor');
    }
  );
  run(
    [
      'createdelightcore:order_deliverer_item',
      'createdelightcore:unopened_order',
      'lightmanscurrency:trading_core',
    ],
    () => {
      e.recipes.kubejs.shaped('createdelightcore:order_deliverer_item', ['AB ', 'BC '], {
        A: 'createdelightcore:unopened_order',
        B: 'lightmanscurrency:trading_core',
        C: '#c:chests',
      });
    }
  );
  run(
    [
      'createdelightcore:supply_commission_table',
      'create:brass_sheet',
      'create:clipboard',
      'create:sturdy_sheet',
      'minecraft:cartography_table',
      'lightmanscurrency:trading_core',
    ],
    () => {
      e.recipes.kubejs
        .shaped('createdelightcore:supply_commission_table', ['FBA', 'CDC', 'AEA'], {
          A: 'create:brass_sheet',
          B: 'create:clipboard',
          C: 'create:sturdy_sheet',
          D: 'minecraft:cartography_table',
          E: 'lightmanscurrency:trading_core',
          F: supplyCommissionCertificate,
        })
        .keepIngredient(supplyCommissionCertificate)
        .id('createdelightcore:supply_commission_table');
    }
  );
  run(
    [
      'createdelightcore:order_requester',
      'create:brass_sheet',
      'create:stock_link',
      'create:packager',
      'create:clipboard',
      'create:redstone_link',
    ],
    () => {
      e.recipes.kubejs
        .shaped('createdelightcore:order_requester', ['FBA', 'CDC', 'AEA'], {
          A: 'create:brass_sheet',
          B: 'create:stock_link',
          C: 'create:packager',
          D: 'create:clipboard',
          E: 'create:redstone_link',
          F: orderRequesterCertificate,
        })
        .keepIngredient(orderRequesterCertificate)
        .id('createdelightcore:order_requester');
    }
  );
  run(
    [
      'createdelightcore:order_board',
      'create:brass_sheet',
      'create:clipboard',
      'minecraft:item_frame',
      'create:stock_link',
      'lightmanscurrency:trading_core',
    ],
    () => {
      e.recipes.kubejs
        .shaped('createdelightcore:order_board', ['FBA', 'CDC', 'AEA'], {
          A: 'create:brass_sheet',
          B: 'create:clipboard',
          C: 'minecraft:item_frame',
          D: 'create:stock_link',
          E: 'lightmanscurrency:trading_core',
          F: orderBoardCertificate,
        })
        .keepIngredient(orderBoardCertificate)
        .id('createdelightcore:order_board');
    }
  );
  run(
    [
      'createdelightcore:order_submission_port',
      'create:brass_sheet',
      'create:packager',
      'create:brass_funnel',
      'createdelightcore:order_deliverer_item',
      'lightmanscurrency:trading_core',
    ],
    () => {
      e.recipes.kubejs
        .shaped('createdelightcore:order_submission_port', ['FBA', 'CDC', 'AEA'], {
          A: 'create:brass_sheet',
          B: 'create:packager',
          C: 'create:brass_funnel',
          D: 'createdelightcore:order_deliverer_item',
          E: 'lightmanscurrency:trading_core',
          F: orderSubmissionCertificate,
        })
        .keepIngredient(orderSubmissionCertificate)
        .id('createdelightcore:order_submission_port');
    }
  );
  run(['createdelightcore:contract_executor', 'createdelightcore:order_deliverer_item'], () => {
    // e.recipes.kubejs.shapeless(
    //     "createdelightcore:contract_executor",
    //     [
    //         "createdelightcore:order_deliverer_item",
    //         "#create:table_cloths"
    //     ]
    // ).id("createdelightcore:contract_executor");
  });
  run(
    [
      'createdelightcore:fission_reactor_controller',
      'createdelightcore:forge_steel_casing',
      'vintageimprovements:redstone_module',
    ],
    () => {
      e.recipes.create
        .item_application('createdelightcore:fission_reactor_controller', [
          'createdelightcore:forge_steel_casing',
          'vintageimprovements:redstone_module',
        ])
        .id('createdelightcore:fission_reactor_controller');
    }
  );
});
