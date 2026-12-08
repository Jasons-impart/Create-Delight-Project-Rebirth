ServerEvents.recipes((e) => {
  //安山总线
  e.recipes.create
    .item_application('createdelightcore:andesite_import_bus', [
      'create:andesite_casing',
      'functionalstorage:controller_extension',
    ])
    .id('createdelightcore:andesite_import_bus');
  e.recipes.kubejs
    .shapeless('createdelightcore:andesite_export_bus', 'createdelightcore:andesite_import_bus')
    .id('createdelightcore:andesite_export_bus_from_import_bus');
  e.recipes.kubejs
    .shapeless('createdelightcore:andesite_import_bus', 'createdelightcore:andesite_export_bus')
    .id('createdelightcore:andesite_import_bus_from_export_bus');
  //钢总线
  e.recipes.create
    .item_application('createdelightcore:steel_import_bus', [
      'createdelightcore:steel_casing',
      'functionalstorage:controller_extension',
    ])
    .id('createdelightcore:steel_import_bus');
  e.recipes.kubejs
    .shapeless('createdelightcore:steel_export_bus', 'createdelightcore:steel_import_bus')
    .id('createdelightcore:steel_export_bus_from_import_bus');
  e.recipes.kubejs
    .shapeless('createdelightcore:steel_import_bus', 'createdelightcore:steel_export_bus')
    .id('createdelightcore:steel_import_bus_from_export_bus');
  //锻造钢总线
  e.recipes.create
    .item_application('createdelightcore:forged_steel_import_bus', [
      'createdelightcore:forge_steel_casing',
      'functionalstorage:controller_extension',
    ])
    .id('createdelightcore:forged_steel_import_bus');
  e.recipes.kubejs
    .shapeless(
      'createdelightcore:forged_steel_export_bus',
      'createdelightcore:forged_steel_import_bus'
    )
    .id('createdelightcore:forged_steel_export_bus_from_import_bus');
  e.recipes.kubejs
    .shapeless(
      'createdelightcore:forged_steel_import_bus',
      'createdelightcore:forged_steel_export_bus'
    )
    .id('createdelightcore:forged_steel_import_bus_from_export_bus');
  //屠宰室核心
  e.shaped('createdelightcore:butchery_room', ['ABA', 'BCB', 'ABA'], {
    A: 'create:andesite_casing',
    B: 'create:andesite_alloy',
    C: 'create:precision_mechanism',
  }).id('createdelightcore:butchery_room');
  e.shaped('createdelightcore:create_in', [' A ', 'ABA', ' A '], {
    A: 'create:cogwheel',
    B: 'create:gearbox',
  }).id('createdelightcore:create_in');
  e.recipes.create
    .mechanical_crafting(
      'createdelightcore:hydropower_station',
      ['AAAAA', 'ABBCA', 'ABDCA', 'ABCCA', 'AAAAA'],
      {
        A: 'ae2:sky_stone_brick',
        B: 'ae2:fluix_crystal',
        C: 'minecraft:quartz',
        D: 'vintageimprovements:redstone_module',
      }
    )
    .id('createdelightcore:mechanical_crafting/hydropower_station');
  // 涡轮转子
  e.recipes.create
    .mechanical_crafting(
      'createdelightcore:wooden_fan',
      [' A A ', 'ABBBA', ' BCB ', 'ABBBA', ' A A '],
      {
        A: '#minecraft:wooden_slabs',
        B: '#minecraft:logs',
        C: 'create:large_water_wheel',
      }
    )
    .id('createdelightcore:mechanical_crafting/wooden_fan');
  e.recipes.create
    .mechanical_crafting(
      'createdelightcore:steel_fan',
      [' A A ', 'ABBBA', ' BCB ', 'ABBBA', ' A A '],
      {
        A: 'createdelightcore:steel_sheet',
        B: 'ae2:sky_dust',
        C: 'createdelightcore:wooden_fan',
      }
    )
    .id('createdelightcore:mechanical_crafting/steel_fan');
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

  //合金电炉
  e.recipes.create
    .mechanical_crafting(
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
    )
    .id('createdelightcore:mechanical_crafting/alloy_electric_furnace');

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

  let orderBoardCertificate = global.Order.reputation.getPermitIngredient('order_board');
  let supplyCommissionCertificate =
    global.Order.reputation.getPermitIngredient('supply_commission_table');
  let orderRequesterCertificate = global.Order.reputation.getPermitIngredient('order_requester');
  let orderSubmissionCertificate =
    global.Order.reputation.getPermitIngredient('order_submission_port');

  e.recipes.kubejs
    .shaped('createdelightcore:supply_commission_table', ['FBA', 'CDC', 'AEA'], {
      A: 'create:brass_sheet',
      B: 'create:clipboard',
      C: 'create:sturdy_sheet',
      D: 'minecraft:cartography_table',
      E: 'lightmanscurrency:trading_core',
      F: 'createdelightcore:order_reputation_certificate',
    })
    .keepIngredient('createdelightcore:order_reputation_certificate')
    .id('createdelightcore:supply_commission_table');

  e.recipes.kubejs
    .shaped('createdelightcore:order_requester', ['FBA', 'CDC', 'AEA'], {
      A: 'create:brass_sheet',
      B: 'create:stock_link',
      C: 'create:packager',
      D: 'create:clipboard',
      E: 'create:redstone_link',
      F: 'createdelightcore:order_reputation_certificate',
    })
    .keepIngredient('createdelightcore:order_reputation_certificate')
    .id('createdelightcore:order_requester');

  e.recipes.kubejs
    .shaped('createdelightcore:order_board', ['FBA', 'CDC', 'AEA'], {
      A: 'create:brass_sheet',
      B: 'create:clipboard',
      C: 'minecraft:item_frame',
      D: 'create:stock_link',
      E: 'lightmanscurrency:trading_core',
      F: 'createdelightcore:order_reputation_certificate',
    })
    .keepIngredient('createdelightcore:order_reputation_certificate')
    .id('createdelightcore:order_board');

  if (cd_item_ok('createdelightcore:order_submission_port'))
    e.recipes.kubejs
      .shaped('createdelightcore:order_submission_port', ['FBA', 'CDC', 'AEA'], {
        A: 'create:brass_sheet',
        B: 'create:packager',
        C: 'create:brass_funnel',
        D: 'createdelightcore:order_deliverer_item',
        E: 'lightmanscurrency:trading_core',
        F: 'createdelightcore:order_reputation_certificate',
      })
      .keepIngredient('createdelightcore:order_reputation_certificate')
      .id('createdelightcore:order_submission_port');
  // e.recipes.kubejs.shapeless(
  //     "createdelightcore:contract_executor",
  //     [
  //         "createdelightcore:order_deliverer_item",
  //         "#create:table_cloths"
  //     ]
  // ).id("createdelightcore:contract_executor")

  e.recipes.create
    .item_application('createdelightcore:fission_reactor_controller', [
      'createdelightcore:forge_steel_casing',
      'vintageimprovements:redstone_module',
    ])
    .id('createdelightcore:fission_reactor_controller');
});
