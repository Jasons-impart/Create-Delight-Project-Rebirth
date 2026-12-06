// priority: 900
// 由 CDR main 自动提取的增量（Create Ore）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run([], () => {
    event.recipes.createoreexcavation;
  });
  run([], () => {
    event.recipes.createoreexcavation;
  });
  run([], () => {
    event.recipes.createoreexcavation;
  });
  run([], () => {
    event.recipes.createoreexcavation;
  });
  run([], () => {
    event.recipes.createoreexcavation;
  });
  run([], () => {
    // event.recipes.createoreexcavation;
  });
  run([], () => {
    event.recipes.createoreexcavation;
  });
  run([], () => {
    event.recipes.createoreexcavation;
  });
  run([], () => {
    // event.recipes.createoreexcavation;
  });
  run(['ratatouille:cocoa_liquor_bucket'], () => {
    e.recipes.createoreexcavation.vein('{"text": "可可原浆"}', 'ratatouille:cocoa_liquor_bucket');
  });
  run(['create:honey_bucket'], () => {
    e.recipes.createoreexcavation.vein('{"text": "蜂蜜"}', 'create:honey_bucket');
  });
  run(['ratatouille:cocoa_liquor', 'createdelightcore:cocoa_liquor_vein'], () => {
    e.recipes.createoreexcavation.extracting(
      Fluid.of('ratatouille:cocoa_liquor', 100),
      'createdelightcore:cocoa_liquor_vein',
      100
    );
  });
  run(['create:honey', 'createdelightcore:honey_vein'], () => {
    e.recipes.createoreexcavation.extracting(
      Fluid.of('create:honey', 100),
      'createdelightcore:honey_vein',
      100
    );
  });
  run(
    [
      'createoreexcavation:extractor',
      'createmetallurgy:steel_block',
      'createdelightcore:steel_sheet',
      'create:mechanical_pump',
      'create:electron_tube',
      'create:hose_pulley',
      'create:brass_casing',
      'create_sa:hydraulic_engine',
      'create:mechanical_drill',
      'create:sturdy_sheet',
    ],
    () => {
      e.recipes.create
        .mechanical_crafting(
          'createoreexcavation:extractor',
          ['ABCBA', 'BDEDB', 'FGHGB', 'BIIIB', 'ABBBA'],
          {
            A: 'createmetallurgy:steel_block',
            B: 'createdelightcore:steel_sheet',
            C: 'create:mechanical_pump',
            D: 'create:electron_tube',
            E: 'create:hose_pulley',
            F: 'create:brass_casing',
            G: 'create_sa:hydraulic_engine',
            H: 'create:mechanical_drill',
            I: 'create:sturdy_sheet',
          }
        )
        .id('createdelightoreexcavation:extractor');
    }
  );
  run(
    [
      'createoreexcavation:drilling_machine',
      'createmetallurgy:steel_block',
      'createdelightcore:steel_sheet',
      'create:mechanical_pump',
      'create:electron_tube',
      'create:spout',
      'create:brass_casing',
      'create_sa:heat_engine',
      'create:mechanical_drill',
      'create:sturdy_sheet',
      'create:brass_tunnel',
    ],
    () => {
      e.recipes.create
        .mechanical_crafting(
          'createoreexcavation:drilling_machine',
          ['ABCBA', 'BDEDB', 'FGHGJ', 'BIIIB', 'ABBBA'],
          {
            A: 'createmetallurgy:steel_block',
            B: 'createdelightcore:steel_sheet',
            C: 'create:mechanical_pump',
            D: 'create:electron_tube',
            E: 'create:spout',
            F: 'create:brass_casing',
            G: 'create_sa:heat_engine',
            H: 'create:mechanical_drill',
            I: 'create:sturdy_sheet',
            J: 'create:brass_tunnel',
          }
        )
        .id('createdelightoreexcavation:drilling_machine');
    }
  );
  run(
    [
      'createdelightcore:prospector',
      'createmetallurgy:steel_ingot',
      'createdelightcore:prospector_core',
      'minecraft:tinted_glass',
    ],
    () => {
      e.recipes.kubejs
        .shaped('createdelightcore:prospector', ['ABA', 'ACA', 'AAA'], {
          A: 'createmetallurgy:steel_ingot',
          B: 'createdelightcore:prospector_core',
          C: 'minecraft:tinted_glass',
        })
        .id('createdelightcore:shaped/prospector');
    }
  );
  run(
    [
      'createdelightcore:prospector_core',
      'createutilities:polished_amethyst',
      'minecraft:ender_eye',
    ],
    () => {
      e.recipes.kubejs
        .shaped('createdelightcore:prospector_core', ['AAA', 'ABA', 'AAA'], {
          A: 'createutilities:polished_amethyst',
          B: 'minecraft:ender_eye',
        })
        .id('createdelightcore:shaped/prospector_core');
    }
  );
  run(
    [
      'create:crushed_raw_copper',
      'create:crushed_raw_tin',
      'minecraft:coal',
      'create:crushed_raw_iron',
      'create:crushed_raw_zinc',
      'minecraft:redstone',
      'createdelightcore:overworld_metal_ore_cluster',
    ],
    () => {
      e.recipes.create.crushing(
        [
          CreateItem.of('create:crushed_raw_copper', 0.75),
          CreateItem.of('create:crushed_raw_tin', 0.75),
          CreateItem.of('minecraft:coal', 0.6),
          CreateItem.of('create:crushed_raw_iron', 0.5),
          CreateItem.of('create:crushed_raw_zinc', 0.5),
          CreateItem.of('4x minecraft:redstone', 0.3),
        ],
        ['createdelightcore:overworld_metal_ore_cluster']
      );
    }
  );
  run(
    [
      'createoreexcavation:raw_redstone',
      'minecraft:raw_iron',
      'create:raw_zinc',
      'minecraft:coal',
      'minecraft:raw_copper',
      'createdelightcore:raw_tin',
      'createdelightcore:overworld_metal_ore_cluster',
    ],
    () => {
      e.recipes.vintageimprovements.vibrating(
        [
          CreateItem.of('createoreexcavation:raw_redstone', 0.75),
          CreateItem.of('minecraft:raw_iron', 0.6),
          CreateItem.of('create:raw_zinc', 0.6),
          CreateItem.of('minecraft:coal', 0.5),
          CreateItem.of('minecraft:raw_copper', 0.25),
          CreateItem.of('createdelightcore:raw_tin', 0.25),
        ],
        ['createdelightcore:overworld_metal_ore_cluster']
      );
    }
  );
  run(['createdelightcore:overworld_metal_ore_cluster', 'ae2:matter_ball'], () => {
    e.recipes.vintageimprovements.vacuumizing(
      [
        CreateItem.of('4x create:veridium', 0.5),
        CreateItem.of('4x create:asurine', 0.5),
        CreateItem.of('4x create:crimsite', 0.5),
        CreateItem.of('4x create:scoria', 0.25),
        CreateItem.of('4x create:ochrum', 0.2),
      ],
      ['createdelightcore:overworld_metal_ore_cluster', 'ae2:matter_ball']
    );
  });
  run(
    [
      'create:crushed_raw_silver',
      'create:crushed_raw_gold',
      'minecraft:lapis_lazuli',
      'minecraft:emerald',
      'minecraft:diamond',
      'createdelightcore:overworld_noble_metal_ore_cluster',
    ],
    () => {
      e.recipes.create.crushing(
        [
          CreateItem.of('create:crushed_raw_silver', 0.5),
          CreateItem.of('create:crushed_raw_gold', 0.5),
          CreateItem.of('4x minecraft:lapis_lazuli', 0.4),
          CreateItem.of('minecraft:emerald', 0.2),
          CreateItem.of('minecraft:diamond', 0.1),
        ],
        ['createdelightcore:overworld_noble_metal_ore_cluster']
      );
    }
  );
  run(
    [
      'createoreexcavation:raw_diamond',
      'createoreexcavation:raw_emerald',
      'minecraft:lapis_lazuli',
      'iceandfire:raw_silver',
      'minecraft:raw_gold',
      'createdelightcore:overworld_noble_metal_ore_cluster',
    ],
    () => {
      e.recipes.vintageimprovements.vibrating(
        [
          CreateItem.of('createoreexcavation:raw_diamond', 0.2),
          CreateItem.of('createoreexcavation:raw_emerald', 0.3),
          CreateItem.of('4x minecraft:lapis_lazuli', 0.4),
          CreateItem.of('iceandfire:raw_silver', 0.25),
          CreateItem.of('minecraft:raw_gold', 0.25),
        ],
        ['createdelightcore:overworld_noble_metal_ore_cluster']
      );
    }
  );
  run(
    [
      'minecraft:quartz',
      'minecraft:gold_nugget',
      'createmetallurgy:crushed_raw_tungsten',
      'minecraft:netherite_scrap',
      'createdelightcore:nether_ore_cluster',
    ],
    () => {
      e.recipes.create.crushing(
        [
          CreateItem.of('minecraft:quartz', 0.75),
          CreateItem.of('3x minecraft:gold_nugget', 0.5),
          CreateItem.of('createmetallurgy:crushed_raw_tungsten', 0.3),
          CreateItem.of('minecraft:netherite_scrap', 0.05),
        ],
        ['createdelightcore:nether_ore_cluster']
      );
    }
  );
  run(
    [
      'createmetallurgy:raw_tungsten',
      'minecraft:ancient_debris',
      'minecraft:quartz',
      'minecraft:gold_nugget',
      'createdelightcore:nether_ore_cluster',
    ],
    () => {
      e.recipes.vintageimprovements.vibrating(
        [
          CreateItem.of('createmetallurgy:raw_tungsten', 0.5),
          CreateItem.of('minecraft:ancient_debris', 0.3),
          CreateItem.of('minecraft:quartz', 0.25),
          CreateItem.of('3x minecraft:gold_nugget', 0.25),
        ],
        ['createdelightcore:nether_ore_cluster']
      );
    }
  );
  run(
    [
      'create:crushed_raw_zinc',
      'northstar:rutile_concentrate',
      'minecraft:glowstone_dust',
      'minecraft:lapis_lazuli',
      'minecraft:redstone',
      'northstar:lunar_sapphire_shard',
      'createdelightcore:moon_ore_cluster',
    ],
    () => {
      e.recipes.create.crushing(
        [
          Item.of('create:crushed_raw_zinc', 2),
          Item.of('northstar:rutile_concentrate'),
          Item.of('minecraft:glowstone_dust'),
          CreateItem.of('4x minecraft:lapis_lazuli', 0.5),
          CreateItem.of('2x minecraft:redstone', 0.5),
          CreateItem.of('northstar:lunar_sapphire_shard', 0.1),
        ],
        ['createdelightcore:moon_ore_cluster']
      );
    }
  );
  run(
    [
      'create:raw_zinc',
      'northstar:rutile_concentrate',
      'northstar:raw_glowstone_ore',
      'minecraft:lapis_lazuli',
      'createoreexcavation:raw_redstone',
      'northstar:lunar_sapphire_shard',
      'createdelightcore:moon_ore_cluster',
    ],
    () => {
      e.recipes.vintageimprovements.vibrating(
        [
          Item.of('create:raw_zinc'),
          Item.of('northstar:rutile_concentrate'),
          Item.of('northstar:raw_glowstone_ore'),
          CreateItem.of('2x minecraft:lapis_lazuli', 0.5),
          CreateItem.of('createoreexcavation:raw_redstone', 0.2),
          CreateItem.of('northstar:lunar_sapphire_shard', 0.3),
        ],
        ['createdelightcore:moon_ore_cluster']
      );
    }
  );
  run(
    [
      'create:crushed_raw_iron',
      'minecraft:quartz',
      'northstar:raw_martian_iron_ore',
      'create:crushed_raw_zinc',
      'create:crushed_raw_copper',
      'minecraft:redstone',
      'createdelightcore:crushed_raw_titanium',
      'createdelightcore:mars_ore_cluster',
    ],
    () => {
      e.recipes.create.crushing(
        [
          Item.of('create:crushed_raw_iron', 2),
          Item.of('minecraft:quartz', 2),
          CreateItem.of('2x northstar:raw_martian_iron_ore', 0.3),
          CreateItem.of('create:crushed_raw_zinc', 0.4),
          CreateItem.of('create:crushed_raw_copper', 0.5),
          Item.of('minecraft:redstone', 2),
          CreateItem.of('createdelightcore:crushed_raw_titanium', 0.2),
        ],
        ['createdelightcore:mars_ore_cluster']
      );
    }
  );
  run(
    [
      'minecraft:raw_iron',
      'minecraft:quartz',
      'northstar:raw_martian_iron_ore',
      'create:raw_zinc',
      'minecraft:raw_copper',
      'createoreexcavation:raw_redstone',
      'northstar:raw_titanium_ore',
      'createdelightcore:mars_ore_cluster',
    ],
    () => {
      e.recipes.vintageimprovements.vibrating(
        [
          Item.of('minecraft:raw_iron'),
          Item.of('minecraft:quartz'),
          CreateItem.of('2x northstar:raw_martian_iron_ore', 0.4),
          CreateItem.of('create:raw_zinc', 0.3),
          CreateItem.of('minecraft:raw_copper', 0.4),
          CreateItem.of('createoreexcavation:raw_redstone', 0.4),
          CreateItem.of('northstar:raw_titanium_ore', 0.4),
        ],
        ['createdelightcore:mars_ore_cluster']
      );
    }
  );
  run(['minecraft:diamond', 'createdelightcore:mars_gemstone_cluster'], () => {
    // e.recipes.create.crushing([
    //     CreateItem.of("minecraft:diamond", 0.2)
    // ],
    //     ["createdelightcore:mars_gemstone_cluster"]);
  });
  run(['createoreexcavation:raw_diamond', 'createdelightcore:mars_gemstone_cluster'], () => {
    // e.recipes.vintageimprovements.vibrating([
    //     CreateItem.of("createoreexcavation:raw_diamond", 0.4)
    // ],
    //     ["createdelightcore:mars_gemstone_cluster"]);
  });
  run(
    [
      'minecraft:quartz',
      'create:crushed_raw_iron',
      'createdelightcore:crushed_raw_titanium',
      'create:crushed_raw_gold',
      'create:crushed_raw_zinc',
      'minecraft:redstone',
      'minecraft:diamond',
      'createdelightcore:venus_ore_cluster',
    ],
    () => {
      e.recipes.create.crushing(
        [
          Item.of('minecraft:quartz', 3),
          CreateItem.of('3x create:crushed_raw_iron', 0.6),
          Item.of('createdelightcore:crushed_raw_titanium'),
          CreateItem.of('2x create:crushed_raw_gold', 0.75),
          CreateItem.of('create:crushed_raw_zinc', 0.5),
          CreateItem.of('minecraft:redstone', 0.5),
          CreateItem.of('minecraft:diamond', 0.1),
        ],
        ['createdelightcore:venus_ore_cluster']
      );
    }
  );
  run(
    [
      'minecraft:quartz',
      'minecraft:raw_iron',
      'northstar:raw_titanium_ore',
      'minecraft:raw_gold',
      'create:raw_zinc',
      'createoreexcavation:raw_redstone',
      'createoreexcavation:raw_diamond',
      'createdelightcore:venus_ore_cluster',
    ],
    () => {
      e.recipes.vintageimprovements.vibrating(
        [
          Item.of('minecraft:quartz'),
          Item.of('minecraft:raw_iron'),
          Item.of('northstar:raw_titanium_ore'),
          Item.of('minecraft:raw_gold'),
          CreateItem.of('create:raw_zinc', 0.5),
          CreateItem.of('createoreexcavation:raw_redstone', 0.25),
          CreateItem.of('createoreexcavation:raw_diamond', 0.1),
        ],
        ['createdelightcore:venus_ore_cluster']
      );
    }
  );
  run(
    [
      'minecraft:redstone',
      'minecraft:lapis_lazuli',
      'minecraft:glowstone_dust',
      'createmetallurgy:crushed_raw_tungsten',
      'create:crushed_raw_gold',
      'createdelightcore:crushed_raw_titanium',
      'createdelightcore:mercury_ore_cluster',
    ],
    () => {
      e.recipes.create.crushing(
        [
          Item.of('minecraft:redstone', 2),
          Item.of('minecraft:lapis_lazuli', 2),
          Item.of('minecraft:glowstone_dust'),
          CreateItem.of('createmetallurgy:crushed_raw_tungsten', 0.8),
          CreateItem.of('create:crushed_raw_gold', 0.5),
          CreateItem.of('createdelightcore:crushed_raw_titanium', 0.3),
        ],
        ['createdelightcore:mercury_ore_cluster']
      );
    }
  );
  run(
    [
      'createoreexcavation:raw_redstone',
      'minecraft:lapis_lazuli',
      'northstar:raw_glowstone_ore',
      'createmetallurgy:raw_tungsten',
      'minecraft:raw_gold',
      'northstar:raw_titanium_ore',
      'createdelightcore:mercury_ore_cluster',
    ],
    () => {
      e.recipes.vintageimprovements.vibrating(
        [
          CreateItem.of('createoreexcavation:raw_redstone', 0.2),
          Item.of('minecraft:lapis_lazuli'),
          Item.of('northstar:raw_glowstone_ore'),
          Item.of('createmetallurgy:raw_tungsten'),
          CreateItem.of('minecraft:raw_gold', 0.75),
          CreateItem.of('northstar:raw_titanium_ore', 0.5),
        ],
        ['createdelightcore:mercury_ore_cluster']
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
  add('createdelightcore:has_cocoa_liquor', ['alexscavesup:candy_cavity']);
  add('createdelightcore:has_honey', [
    'the_bumblezone:crystal_canyon',
    'the_bumblezone:floral_meadow',
    'the_bumblezone:hive_pillar',
    'the_bumblezone:hive_wall',
    'the_bumblezone:howling_constructs',
    'the_bumblezone:pollinated_fields',
    'the_bumblezone:pollinated_pillar',
    'the_bumblezone:sugar_water_floor',
  ]);
  add('northstar:venus_biomes', [
    'northstar:venus_fungal_caverns',
    'northstar:venus_fungal_forest',
    'northstar:venus_lava_caves',
    'northstar:venus_sulfuric_caverns',
    'northstar:venusian_plains',
    'northstar:venusian_wastes',
  ]);
  add('northstar:mars_biomes', [
    'northstar:martian_crimsite_caverns',
    'northstar:martian_dunes',
    'northstar:martian_highlands',
    'northstar:martian_magmatic_caves',
    'northstar:martian_overgrown_caverns',
    'northstar:martian_peaks',
  ]);
  add('northstar:mercury_biomes', [
    'northstar:mercury_basins',
    'northstar:mercury_hills',
    'northstar:mercury_icy_caverns',
    'northstar:mercury_magmatic_caverns',
  ]);
  add('createdelightcore:ore_cluster', [
    'createdelightcore:overworld_metal_ore_cluster',
    'createdelightcore:overworld_noble_metal_ore_cluster',
    'createdelightcore:nether_ore_cluster',
    'createdelightcore:moon_ore_cluster',
    'createdelightcore:mars_ore_cluster',
    'createdelightcore:mars_gemstone_cluster',
    'createdelightcore:mercury_ore_cluster',
    'createdelightcore:venus_ore_cluster',
    'createdelightcore:glacio_ore_cluster',
  ]);
  add('createoreexcavation:drills_diamonds', [
    'createoreexcavation:diamond_drill',
    'createoreexcavation:netherite_drill',
  ]);
});

ServerEvents.tags('block', (e) => {
  const add = (tag, ids) => {
    const ok = ids.filter((id) => !id.includes(':') || global.cdrHasBlock(id));
    if (!ok.length) return;
    try {
      e.add(tag, ok);
    } catch (err) {
      console.warn('[CDR标签跳过] ' + err);
    }
  };
  add('createdelightcore:cluster_mineable', ['minecraft:netherrack']);
});
