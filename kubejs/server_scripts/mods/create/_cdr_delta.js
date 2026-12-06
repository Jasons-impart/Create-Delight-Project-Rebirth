// priority: 900
// 由 CDR main 自动提取的增量（Create）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['createdelightcore:molten_andesite', 'createmetallurgy:molten_iron'], () => {
    e.recipes.createmetallurgy.alloying(Fluid.of('createdelightcore:molten_andesite', 270), [
      Fluid.of('createmetallurgy:molten_iron', 20),
      'andesite',
    ]);
  });
  run(['createdelightcore:molten_andesite', 'createmetallurgy:molten_zinc'], () => {
    e.recipes.createmetallurgy.alloying(Fluid.of('createdelightcore:molten_andesite', 270), [
      Fluid.of('createmetallurgy:molten_zinc', 20),
      'andesite',
    ]);
  });
  run(['createdelightcore:carbon_dust', 'createmetallurgy:graphite'], () => {
    e.recipes.create
      .milling(['createdelightcore:carbon_dust'], 'createmetallurgy:graphite')
      .id('createdelightcore:milling/carbon_dust');
  });
  run(['createdelightcore:carbon_plate', 'createdelightcore:carbon_dust'], () => {
    e.recipes.vintageimprovements.pressurizing(
      'createdelightcore:carbon_plate',
      ['createdelightcore:carbon_dust'],
      200
    );
  });
  run(['minecraft:diorite', 'minecraft:quartz'], () => {
    e.recipes.create
      .mixing('minecraft:diorite', ['#c:cobblestone/normal', 'minecraft:quartz'])
      .id('createdelightcore:mixing/diorite');
  });
  run(['minecraft:calcite', 'minecraft:flint', 'minecraft:bone_block', 'minecraft:lava'], () => {
    e.recipes.create
      .compacting('minecraft:calcite', [
        'minecraft:flint',
        'minecraft:bone_block',
        Fluid.of('minecraft:lava', 100),
      ])
      .id('createdelightcore:compacting/calcite');
  });
  run(['create:cardboard'], () => {
    e.recipes.create
      .compacting('create:cardboard', ['3x minecraft:paper'])
      .id('createdelightcore:compacting/cardboard');
  });
  run(['create:zinc_block', 'create:raw_zinc_block'], () => {
    e.recipes.minecraft.blasting(Item.of('create:zinc_block'), 'create:raw_zinc_block');
  });
  run(['create:zinc_block', 'create:raw_zinc_block'], () => {
    e.recipes.minecraft.smelting(Item.of('create:zinc_block'), 'create:raw_zinc_block');
  });
  run(['create:polished_rose_quartz', 'create:rose_quartz'], () => {
    e.recipes.create
      .sandpaper_polishing('create:polished_rose_quartz', 'create:rose_quartz')
      .id('createdelightcore:sandpaper_polishing/rose_quartz');
  });
  run(['create:polished_rose_quartz', 'create:rose_quartz'], () => {
    e.recipes.create
      .cutting('create:polished_rose_quartz', 'create:rose_quartz')
      .id('createdelightcore:cutting/polished_rose_quartz');
  });
  run(['createutilities:polished_amethyst', 'minecraft:amethyst_shard'], () => {
    e.recipes.create
      .cutting('createutilities:polished_amethyst', 'minecraft:amethyst_shard')
      .id('createdelightcore:cutting/polished_amethyst');
  });
  run(['create:weighted_ejector', 'create:depot', 'create:cogwheel'], () => {
    e.recipes.kubejs
      .shapeless('create:weighted_ejector', [
        '#c:spring/between_500_2_1000',
        'create:depot',
        'create:cogwheel',
      ])
      .id('createdelightcore:crafting/kinetics/weighted_ejector');
  });
  run(['create:andesite_casing', 'create:chute'], () => {
    e.recipes.kubejs
      .shapeless('3x create:portable_storage_interface', [
        '#c:spring/below_500',
        'create:andesite_casing',
        'create:chute',
      ])
      .id('createdelightcore:crafting/kinetics/portable_storage_interface');
  });
  run(['create:portable_fluid_interface', 'create:copper_casing', 'create:chute'], () => {
    e.recipes.kubejs
      .shapeless('create:portable_fluid_interface', [
        '#c:spring/below_500',
        'create:copper_casing',
        'create:chute',
      ])
      .id('createdelightcore:crafting/kinetics/portable_fluid_interface');
  });
  run(
    ['create:spout', 'create:copper_sheet', 'create:copper_casing', 'minecraft:dried_kelp'],
    () => {
      e.recipes.kubejs
        .shaped('create:spout', ['ABA', ' C '], {
          A: 'create:copper_sheet',
          B: 'create:copper_casing',
          C: 'minecraft:dried_kelp',
        })
        .id('createdelightcore:crafting/kinetics/spout');
    }
  );
  run(
    ['create:schematicannon', 'minecraft:dispenser', 'minecraft:smooth_stone', 'create:iron_sheet'],
    () => {
      e.recipes.kubejs
        .shaped('create:schematicannon', ['D D', 'CAC', 'BBB'], {
          A: 'minecraft:dispenser',
          B: 'minecraft:smooth_stone',
          C: '#minecraft:logs',
          D: 'create:iron_sheet',
        })
        .id('createdelightcore:crafting/schematics/schematicannon');
    }
  );
  run(['create:shaft', 'minecraft:copper_block'], () => {
    e.recipes.kubejs
      .shaped('2x create:steam_engine', [' A ', ' B ', ' C '], {
        A: 'create:shaft',
        B: '#c:spring/between_500_2_1000',
        C: 'minecraft:copper_block',
      })
      .id('createdelightcore:crafting/kinetics/steam_engine');
  });
  run(['create:steam_whistle', 'create:golden_sheet', 'minecraft:copper_ingot'], () => {
    e.recipes.kubejs
      .shaped('create:steam_whistle', [' A ', ' B ', ' C '], {
        A: 'create:golden_sheet',
        B: '#c:spring/below_500',
        C: 'minecraft:copper_ingot',
      })
      .id('createdelightcore:crafting/kinetics/steam_whistle');
  });
  run(
    [
      'create:mechanical_arm',
      'create:brass_sheet',
      'create:andesite_alloy',
      'create:precision_mechanism',
      'create:brass_casing',
    ],
    () => {
      e.recipes.kubejs
        .shaped('create:mechanical_arm', ['AAB', 'AC ', 'DE '], {
          A: 'create:brass_sheet',
          B: 'create:andesite_alloy',
          C: '#c:spring/between_500_2_1000',
          D: 'create:precision_mechanism',
          E: 'create:brass_casing',
        })
        .id('createdelightcore:crafting/kinetics/mechanical_arm');
    }
  );
  run([], () => {
    e.recipes.create.mixing(
      '2x create:brass_nugget',
      ['#c:nuggets/copper', '#c:nuggets/zinc'],
      400
    );
  });
  run(
    [
      'create:precision_mechanism',
      'create:golden_sheet',
      'create:cogwheel',
      'create:large_cogwheel',
    ],
    () => {
      e.recipes.create.sequenced_assembly('create:precision_mechanism', 'create:golden_sheet', [
        cd_step_deploying(iner, iner, 'create:cogwheel'),
        cd_step_deploying(iner, iner, 'create:large_cogwheel'),
        cd_step_deploying(iner, iner, '#c:spring/between_500_2_1000'),
      ]);
    }
  );
  run(['create:iron_sheet', 'createmetallurgy:molten_tin', 'create:polished_rose_quartz'], () => {
    e.recipes.create.sequenced_assembly('2x create:electron_tube', 'create:iron_sheet', [
      cd_step_deploying(iner_2, iner_2, '#c:wires/electric'),
      cd_step_filling(iner_2, iner_2, 'createmetallurgy:molten_tin', 10),
      cd_step_deploying(iner_2, iner_2, 'create:polished_rose_quartz'),
      cd_step_cutting(iner_2, iner_2),
    ]);
  });
  run(
    [
      'createdelightcore:incomplete_electron_tube',
      'create:electron_tube',
      'create:iron_sheet',
      'create:polished_rose_quartz',
    ],
    () => {
      {
        let iner = 'createdelightcore:incomplete_electron_tube';
        e.recipes.create
          .sequenced_assembly(['create:electron_tube', 'create:iron_sheet'], 'create:iron_sheet', [
            cd_step_deploying(iner, iner, 'create:polished_rose_quartz'),
          ])
          .transitionalItem(iner_2)
          .loops(1)
          .id('createdelightcore:crafting/materials/electron_tube_2');
      }
    }
  );
  run(['create:electron_tube', 'createdelightcore:bleak_electron_tube'], () => {
    e.recipes.create_new_age.energising(
      'create:electron_tube',
      'createdelightcore:bleak_electron_tube',
      10000
    );
  });
  run(['minecraft:copper_block'], () => {
    e.recipes.vintageimprovements.turning('3x create:fluid_tank', 'minecraft:copper_block');
  });
  run(['create:fluid_pipe', 'create:copper_sheet'], () => {
    e.recipes.vintageimprovements.curving('create:fluid_pipe', 'create:copper_sheet');
  });
  run([], () => {
    e.recipes.shaped('12x create:fluid_pipe', ['ABA'], {
      A: '#c:plates/bronze',
      B: '#c:ingots/bronze',
    });
  });
  run([], () => {
    e.recipes.shaped('12x create:fluid_pipe', ['A', 'B', 'A'], {
      A: '#c:plates/bronze',
      B: '#c:ingots/bronze',
    });
  });
  run(['minecraft:barrel'], () => {
    e.recipes.shaped('3x create_connected:fluid_vessel', ['ABA'], {
      A: '#c:plates/bronze',
      B: 'minecraft:barrel',
    });
  });
  run(['minecraft:barrel'], () => {
    e.recipes.shaped('3x create:fluid_tank', ['A', 'B', 'A'], {
      A: '#c:plates/bronze',
      B: 'minecraft:barrel',
    });
  });
  run([], () => {
    e.recipes.vintageimprovements.curving('3x create:fluid_pipe', '#c:plates/bronze');
  });
  run([], () => {
    e.recipes.shaped('12x create:chute', ['A', 'B', 'A'], {
      A: '#c:plates/tungsten',
      B: '#c:ingots/tungsten',
    });
  });
  run(['minecraft:barrel'], () => {
    e.recipes.shaped('3x create_connected:item_silo', ['ABA'], {
      A: '#c:plates/tungsten',
      B: 'minecraft:barrel',
    });
  });
  run(['minecraft:barrel'], () => {
    e.recipes.shaped('3x create:item_vault', ['A', 'B', 'A'], {
      A: '#c:plates/tungsten',
      B: 'minecraft:barrel',
    });
  });
  run(['create:sturdy_sheet'], () => {
    e.recipes.vintageimprovements.hammering('create:sturdy_sheet', '#c:ingots/steel');
  });
  run(['create:sturdy_sheet'], () => {
    e.recipes.vintageimprovements.hammering('create:sturdy_sheet', '#c:ingots/tungsten');
  });
  run(['create:railway_casing', 'create:brass_casing', 'createmetallurgy:molten_steel'], () => {
    e.recipes.createmetallurgy.casting_in_basin(
      'create:railway_casing',
      ['create:brass_casing', Fluid.of('createmetallurgy:molten_steel', 90)],
      70,
      true
    );
  });
  run(['create:andesite_casing', 'createdelightcore:molten_andesite'], () => {
    e.recipes.createmetallurgy.casting_in_basin(
      'create:andesite_casing',
      ['#c:stripped_logs', Fluid.of('createdelightcore:molten_andesite', 90)],
      70,
      true
    );
  });
  run(['minecraft:ink_sac', 'ratatouille:sausage_casing', 'create_dragons_plus:black_dye'], () => {
    e.recipes.create.sequenced_assembly('minecraft:ink_sac', 'ratatouille:sausage_casing', [
      cd_step_filling(iner_3, iner_3, 'create_dragons_plus:black_dye', 500),
      cd_step_deploying(iner_3, iner_3, '#c:slimeballs'),
    ]);
  });
  run(['minecraft:tnt', 'supplementaries:lumisene'], () => {
    e.recipes.create.sequenced_assembly('minecraft:tnt', '#c:sand', [
      cd_step_filling(iner_4, iner_4, 'supplementaries:lumisene', 100),
    ]);
  });
  run(['ae2:tiny_tnt', 'ae2:certus_quartz_dust', 'supplementaries:lumisene'], () => {
    e.recipes.create.sequenced_assembly('ae2:tiny_tnt', 'ae2:certus_quartz_dust', [
      cd_step_filling(iner_5, iner_5, 'supplementaries:lumisene', 100),
    ]);
  });
  run(['create:empty_blaze_burner', 'createaddition:iron_rod', 'minecraft:netherrack'], () => {
    e.recipes.kubejs
      .shaped('create:empty_blaze_burner', [' A ', 'ABA', ' A '], {
        A: 'createaddition:iron_rod',
        B: 'minecraft:netherrack',
      })
      .id('createdelightcore:empty_blaze_burner_from_iron_rods');
  });
  run(['createmetallurgy:steel_ingot'], () => {
    e.recipes.minecraft.stonecutting(
      Item.of('6x create:industrial_iron_block'),
      'createmetallurgy:steel_ingot'
    );
  });
  run(['createmetallurgy:steel_ingot'], () => {
    e.recipes.minecraft.stonecutting(
      Item.of('6x create:industrial_iron_block'),
      'createmetallurgy:steel_ingot'
    );
  });
  run(['create:sweet_roll', 'create_deepfried:donut', 'c:milk'], () => {
    e.recipes.create
      .filling('create:sweet_roll', ['create_deepfried:donut', FluidIngredients('c:milk', 250)])
      .id('createdelightcore:filling/sweet_roll');
  });
  run(['alexscavesup:gingerbread_crumbs', 'c:milk'], () => {
    e.recipes.create
      .filling('3x create:sweet_roll', [
        'alexscavesup:gingerbread_crumbs',
        FluidIngredients('c:milk', 250),
      ])
      .id('createdelightcore:filling/gingerbread_sweet_roll');
  });
  run(['railways:portable_fuel_interface', 'create:railway_casing', 'create:chute'], () => {
    e.recipes.kubejs
      .shapeless('railways:portable_fuel_interface', [
        '#c:spring/between_500_2_1000',
        'create:railway_casing',
        'create:chute',
      ])
      .id('createdelightcore:crafting/portable_fuel_interface');
  });
  run(['create:brass_sheet', 'alexscavesup:telecore'], () => {
    cd_deploy('2x create:precision_mechanism', ['create:brass_sheet', 'alexscavesup:telecore'])
      .id('createdelightcore:deploying/precision_mechanism_from_telecore');
  });
  run(
    [
      'create:blaze_burner',
      'minecraft:blaze_powder',
      'minecraft:blaze_rod',
      'create:empty_blaze_burner',
    ],
    () => {
      e.recipes.kubejs
        .shaped('create:blaze_burner', ['AAA', 'BCB', 'BDB'], {
          A: 'minecraft:blaze_powder',
          B: 'minecraft:blaze_rod',
          C: 'create:empty_blaze_burner',
          D: '#mynethersdelight:bullet_pepper',
        })
        .id('createdelightcore:shaped/blaze_burner');
    }
  );
  run(['createmetallurgy:molten_iron', 'minecraft:iron_trapdoor'], () => {
    e.recipes.createmetallurgy.melting(
      Fluid.of('createmetallurgy:molten_iron', 360),
      'minecraft:iron_trapdoor'
    );
  });
  run(['createmetallurgy:molten_netherite', 'supplementaries:netherite_trapdoor'], () => {
    e.recipes.createmetallurgy.melting(
      Fluid.of('createmetallurgy:molten_netherite', 360),
      'supplementaries:netherite_trapdoor'
    );
  });
  run(['create:pulp', 'createdelightcore:paper_pulp'], () => {
    e.recipes.create.mixing('create:pulp', Fluid.of('createdelightcore:paper_pulp', 50));
  });
  run(['minecraft:slime_ball'], () => {
    e.recipes.create
      .cutting('2x ratatouille:sausage_casing', 'minecraft:slime_ball')
      .id('createdelightcore:cutting/sausage');
  });
  run(['minecraft:sponge', 'minecraft:water'], () => {
    e.recipes.create.compacting('2x minecraft:sponge', [
      'minecraft:sponge',
      '4x alexscavesup:ping_pong_sponge',
      Fluid.of('minecraft:water', 50),
    ]);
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
  add('create:blaze_burner_fuel/special', [
    'mynethersdelight:magma_cake_slice',
    'mynethersdelight:hot_cream_cone',
  ]);
  add('create:cogwheel', ['create:cogwheel', 'create:large_cogwheel']);
  add('create_bs:vaults', ['create:item_vault', 'create_connected:item_silo']);
  add('create:bottomless/allow', [
    'ratatouille:cocoa_liquor',
    'createdelightcore:egg_yolk',
    'create:honey',
    'createdelightcore:vinegar',
    'vintageimprovements:sulfuric_acid',
    'netherexp:ectoplasm',
    'the_bumblezone:sugar_water_still',
    'minecraft:lava',
  ]);
});
