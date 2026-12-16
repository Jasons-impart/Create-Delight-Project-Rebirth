ServerEvents.recipes((e) => {
  remove_recipes_id(e, [
    'northstar:compacting/carbon_from_biofuel',
    'northstar:mixing/titanium1',
    'northstar:mixing/titanium2',
    'northstar:sequenced_assembly/titanium',
    'northstar:crushing/limestone',
    'northstar:crushing/sand',
    'northstar:crushing/basalt',
    'northstar:mixing/brine',
    'northstar:compacting/brine_to_salt',
    'northstar:compacting/martian_steel_ingot',
    'northstar:compacting/biofuel_from_dried_kelp',
    'northstar:compacting/biofuel_from_dry_plant_fiber',
    'northstar:mixing/hydrocarbon_from_carbon',
    'northstar:mixing/hydrocarbon_from_sodium',
    'northstar:sandpaper_polishing/amethyst_shard',
    'northstar:sandpaper_polishing/amethyst_shard_using_deployer',
    'northstar:crafting/tungsten_block_from_ingot',
    'northstar:crafting/tungsten_ingot_from_nuggets',
    'northstar:crafting/tungsten_ingot_from_block',
    'northstar:pressing/tungsten_ingot',
    'northstar:crafting/tungsten_nugget_from_ingot',
    'northstar:crafting/titanium_ingot_from_block',
    'northstar:crafting/titanium_nugget_from_ingot',
    'northstar:crafting/titanium_ingot_from_nuggets',
    'northstar:splashing/crushed_raw_tungsten',
  ]);
  remove_recipes_output(e, [
    'northstar:circuit',
    'northstar:advanced_circuit',
    'northstar:targeting_computer',
    'northstar:electrolysis_machine',
    'northstar:solar_panel',
    'northstar:circuit_engraver',
    'northstar:titanium_block',
    'northstar:hardened_precision_mechanism',
    'northstar:vanilla_ice_cream',
    'northstar:chocolate_ice_cream',
    'northstar:strawberry_ice_cream',
    'northstar:raw_ice_cream_cone',
    'northstar:ice_cream_cone',
    'northstar:sodium_catalyst',
    'northstar:dry_plant_fiber',
  ]);
  const { kubejs, create, vintageimprovements, create_new_age, createmetallurgy } = e.recipes;
  e.remove({ type: 'northstar:electrolysis' });
  e.remove({ type: 'northstar:engraving' });
  e.remove({ output: 'northstar:titanium_ingot', type: 'blasting' });
  e.remove({ output: 'northstar:titanium_ingot', type: 'smelting' });
  e.replaceInput(
    {
      output: [
        'northstar:rocket_thruster',
        'northstar:rocket_combustion_chamber',
        'northstar:rocket_controls',
        'northstar:rocket_station',
        'northstar:atmospheric_concentrator',
        'northstar:oxygen_filler',
      ],
    },
    'northstar:titanium_sheet',
    'createdelightcore:steel_sheet'
  );
  e.replaceInput(
    {
      output: [
        'northstar:iron_space_suit_boots',
        'northstar:iron_space_suit_leggings',
        'northstar:iron_space_suit_chestpiece',
        'northstar:iron_space_suit_helmet',
      ],
    },
    'create:iron_sheet',
    'createdelightcore:steel_sheet'
  );
  e.replaceInput(
    {
      output: ['northstar:rocket_station', 'northstar:space_atlas'],
    },
    'northstar:titanium_ingot',
    'createmetallurgy:steel_ingot'
  );
  e.replaceInput(
    { output: 'northstar:atmospheric_concentrator' },
    'northstar:circuit',
    'create_sa:heat_engine'
  );
  e.replaceInput('*', 'northstar:hardened_precision_mechanism', 'create_sa:heat_engine');
  e.replaceOutput(
    { id: 'northstar:splashing/crushed_raw_tungsten' },
    'minecraft:quartz',
    'minecraft:gold_nugget'
  );
  e.replaceOutput('*', 'northstar:raw_titanium_ore', 'createdelightcore:crushed_raw_titanium');
  kubejs
    .shaped('createdelightcore:electrolyzer', ['AEA', 'BCB', 'ADA'], {
      A: '#c:plates/steel',
      B: 'createdieselgenerators:oil_barrel',
      C: '#c:graphite',
      D: 'createaddition:modular_accumulator',
      E: 'northstar:lunar_sapphire_crystal',
    })
    .id('createdelightcore:electrolyzer');

  kubejs
    .shaped('createdelightcore:oxygen_tank', ['AAA', 'BCB', 'DDD'], {
      A: '#minecraft:wool',
      B: 'create_sa:small_filling_tank',
      C: 'northstar:moon_sand',
      D: 'northstar:titanium_sheet',
    })
    .id('createdelightcore:oxygen_tank');

  kubejs
    .shaped('createdelightcore:sturdy_oxygen_tank', ['AAA', 'BCB', 'DDD'], {
      A: '#minecraft:wool',
      B: 'create_sa:medium_fueling_tank',
      C: 'northstar:venus_gravel',
      D: 'northstar:martian_steel_sheet',
    })
    .id('createdelightcore:sturdy_oxygen_tank');

  create_new_age
    .energising('northstar:raw_glowstone_ore', 'northstar:enriched_glowstone_ore', 10000)
    .id('createdelightcore:energising/enriched_glowstone_ore');

  create
    .mechanical_crafting('northstar:titanium_ingot', ['AAA', 'AAA', 'AAA'], {
      A: 'northstar:titanium_nugget',
    })
    .id('createdelightcore:mechanical_crafting/titanium_ingot_from_nuggets');

  create
    .crushing(CreateItem.of('northstar:rutile_concentrate', 0.1), [
      ['northstar:moon_sand', 'northstar:mars_sand'],
    ])
    .id('createdelightcore:crushing/rutile_concentrate_from_sand');
  vintageimprovements
    .vacuumizing(Fluid.of('northstar:titanium_tetrachloride', 250), [
      Fluid.of('northstar:chlorine', 25),
      Fluid.of('northstar:carbon', 250),
      'northstar:rutile_concentrate',
    ])
    .secondaryFluidInput(0)
    .superheated()
    .id('createdelightcore:vacuumizing/titanium_tetrachloride');
  vintageimprovements
    .vacuumizing(
      ['createdelightcore:titanium_dust', 'vintagedelight:salt_dust'],
      [Fluid.of('northstar:titanium_tetrachloride', 500), Fluid.of('northstar:sodium', 50)]
    )
    .superheated()
    .id('createdelightcore:vacuumizing/titanium_ingot');

  {
    let iner = 'northstar:unfinished_circuit';
    create
      .sequenced_assembly('northstar:circuit', 'alexscavesup:polymer_plate', [
        cd_deploy(iner, [iner, 'northstar:polished_amethyst']),
        cd_deploy(iner, [iner, 'create:copper_sheet']),
        cd_deploy(iner, [iner, 'ae2:logic_processor']),
        vintageimprovements.laser_cutting(iner, iner),
      ])
      .loops(1)
      .transitionalItem(iner)
      .id('createdelightcore:sequenced_assembly/circuit');
  }
  {
    let iner = 'northstar:unfinished_advanced_circuit';
    create
      .sequenced_assembly('northstar:advanced_circuit', 'northstar:circuit', [
        cd_deploy(iner, [iner, 'northstar:polished_lunar_sapphire']),
        cd_deploy(iner, [iner, 'northstar:martian_steel_sheet']),
        cd_deploy(iner, [iner, 'ae2omnicells:omni_link_processor']),
        vintageimprovements.laser_cutting(iner, iner),
      ])
      .loops(1)
      .transitionalItem(iner)
      .id('createdelightcore:sequenced_assembly/advanced_circuit');
  }
  {
    let iner = 'northstar:unfinished_targeting_computer';
    create
      .sequenced_assembly('northstar:targeting_computer', 'createdelightcore:steel_sheet', [
        cd_deploy(iner, [iner, 'northstar:polished_diamond']),
        cd_deploy(iner, [iner, 'northstar:circuit']),
        cd_deploy(iner, [iner, 'create_sa:heat_engine']),
        vintageimprovements.laser_cutting(iner, iner),
      ])
      .loops(1)
      .transitionalItem(iner)
      .id('createdelightcore:sequenced_assembly/targeting_computer');
  }
  metal_production_line(
    e,
    [
      'northstar:titanium_block',
      'northstar:titanium_ingot',
      'northstar:titanium_nugget',
      'northstar:titanium_sheet',
      'createdelightcore:molten_titanium',
    ],
    'heated',
    100
  );

  metal_production_line_5(e, [
    'createdelightcore:dirty_titanium_dust',
    'createdelightcore:titanium_dust',
    'createdelightcore:crushed_raw_titanium',
    'northstar:raw_titanium_ore',
    'northstar:titanium_nugget',
    'northstar:titanium_ingot',
  ]);

  metal_production_line_3(
    e,
    [
      'northstar:martian_steel_block',
      'northstar:martian_steel_ingot',
      'northstar:martian_steel_sheet',
      'createdelightcore:molten_martian_steel',
    ],
    'heated',
    100
  );

  createmetallurgy
    .melting(Fluid.of('createdelightcore:molten_titanium', 90), 'createdelightcore:titanium_dust')
    .heatRequirement('heated')
    .processingTime(30)
    .id('createdelightcore:melting/molten_titanium_from_titanium_dust');
  createmetallurgy
    .melting(
      [
        Fluid.of('createdelightcore:molten_titanium', 90),
        Fluid.of('createmetallurgy:molten_slag', 30),
      ],
      'createdelightcore:dirty_titanium_dust'
    )
    .heatRequirement('heated')
    .processingTime(40)
    .id('createdelightcore:melting/molten_titanium_from_dirty_titanium_dust');
  createmetallurgy
    .melting(
      [
        Fluid.of('createdelightcore:molten_titanium', 90),
        Fluid.of('createmetallurgy:molten_slag', 45),
      ],
      '#c:raw_materials/titanium'
    )
    .heatRequirement('heated')
    .processingTime(40)
    .id('createdelightcore:melting/molten_titanium_from_raw_titanium');

  createmetallurgy
    .alloying(Fluid.of('createdelightcore:molten_martian_steel', 180), [
      Fluid.of('createdelightcore:molten_titanium', 90),
      'northstar:raw_martian_iron_ore',
    ])
    .heatRequirement('superheated')
    .processingTime(100)
    .id('createdelightcore:alloying/martian_steel');

  // 混合燃料
  e.recipes.create
    .mixing(Fluid.of('createdelightcore:fuel_mixtures', 100), [
      Fluid.of('createdieselgenerators:gasoline', 50),
      Fluid.of('createdieselgenerators:diesel', 50),
    ])
    .id('createdelightcore:recipes/fuel_mixtures');
  e.recipes.create
    .mixing(Fluid.of('createdelightcore:fuel_mixtures', 200), [
      Fluid.of('createdieselgenerators:gasoline', 50),
      Fluid.of('createdieselgenerators:biodiesel', 75),
    ])
    .id('createdelightcore:sub_recipes/fuel_mixtures');

  e.recipes.create
    .mixing(Fluid.of('createdelightcore:ice_lubricating_oil', 500), [
      Fluid.of('createdelightcore:lubricating_oil', 250),
      Fluid.of('createdelightcore:ice_dragon_blood', 25),
    ])
    .id('createdelightcore:mixing/ice_lubricating_oil_from_ice_dragon_blood');
});
