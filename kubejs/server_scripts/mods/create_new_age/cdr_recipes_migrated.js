// priority: 900
// 由 CDR main 自动提取的增量（Create New Age）。每条配方都做存在性守卫，缺物品时静默跳过。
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
      'create_new_age:reinforced_energiser',
      'create_new_age:advanced_energiser',
      'create_new_age:overcharged_diamond',
      'createdelightcore:bleak_electron_tube',
      'alexscavesup:tesla_bulb',
    ],
    () => {
      e.recipes.create.sequenced_assembly(
        'create_new_age:reinforced_energiser',
        'create_new_age:advanced_energiser',
        [
          cd_step_deploying(iner, iner, 'create_new_age:overcharged_diamond'),
          cd_step_deploying(iner, iner, 'createdelightcore:bleak_electron_tube'),
          cd_step_deploying(iner, iner, 'alexscavesup:tesla_bulb'),
        ]
      );
    }
  );
  run(['create_new_age:magnetite_block'], () => {
    e.recipes.vintageimprovements
      .pressurizing('create_new_age:magnetite_block', ingr_1)
      .heated()
      .id('createdelightcore:pressurizing/magnetite_block');
  });

  run(
    [
      'create_new_age:layered_magnet',
      'create_new_age:redstone_magnet',
      'create_new_age:overcharged_golden_sheet',
      'create_new_age:overcharged_iron_sheet',
    ],
    () => {
      e.recipes.create.sequenced_assembly(
        'create_new_age:layered_magnet',
        'create_new_age:redstone_magnet',
        [
          cd_step_deploying(iner_3, iner_3, 'create_new_age:overcharged_golden_sheet'),
          cd_step_deploying(iner_3, iner_3, 'create_new_age:overcharged_iron_sheet'),
        ]
      );
    }
  );
  run(
    [
      'create_new_age:fluxuated_magnetite',
      'c:acid',
      'create_new_age:overcharged_diamond',
      'create_new_age:layered_magnet',
      'minecraft:blaze_powder',
    ],
    () => {
      e.recipes.vintageimprovements.pressurizing('create_new_age:fluxuated_magnetite', [
        FluidIngredients('c:acid', 250),
        'create_new_age:overcharged_diamond',
        'create_new_age:overcharged_diamond',
        'create_new_age:layered_magnet',
        'minecraft:blaze_powder',
        'minecraft:blaze_powder',
      ]);
    }
  );

  run(
    [
      'create_new_age:carbon_brushes',
      'create:shaft',
      'createaddition:copper_spool',
      'createdelightcore:carbon_plate',
      'createdelightcore:molten_andesite',
    ],
    () => {
      e.recipes.create.sequenced_assembly('create_new_age:carbon_brushes', 'create:shaft', [
        cd_step_deploying(iner_4, iner_4, 'createaddition:copper_spool'),
        cd_step_deploying(iner_4, iner_4, 'createdelightcore:carbon_plate'),
        e.recipes.create.filling(iner_4, [
          iner_4,
          Fluid.of('createdelightcore:molten_andesite', 810),
        ]),
      ]);
    }
  );

  run(
    [
      'createaddition:electric_motor',
      'createaddition:copper_spool',
      'create_sa:heat_engine',
      'createdelightcore:molten_andesite',
    ],
    () => {
      e.recipes.create.sequenced_assembly(
        '2x create_new_age:basic_motor',
        'createaddition:electric_motor',
        [
          cd_step_deploying(iner, iner, 'createaddition:copper_spool'),
          cd_step_deploying(iner, iner, 'create_sa:heat_engine'),
          e.recipes.create.filling(iner, [
            iner,
            Fluid.of('createdelightcore:molten_andesite', 360),
          ]),
        ]
      );
    }
  );
  run(
    ['create_new_age:basic_motor', 'create_sa:steam_engine', 'createmetallurgy:molten_obdurium'],
    () => {
      e.recipes.create.sequenced_assembly(
        '2x create_new_age:advanced_motor',
        'create_new_age:basic_motor',
        [
          cd_step_deploying(iner_1, iner_1, '#createaddition:high_current_spools'),
          cd_step_deploying(iner_1, iner_1, 'create_sa:steam_engine'),
          e.recipes.create.filling(iner_1, [
            iner_1,
            Fluid.of('createmetallurgy:molten_obdurium', 360),
          ]),
        ]
      );
    }
  );
  run(
    [
      'create_new_age:advanced_motor',
      'createaddition:superconducting_spool',
      'createdelightcore:magnetic_mechanism',
      'c:molten_neodymium',
    ],
    () => {
      e.recipes.create.sequenced_assembly(
        '2x create_new_age:reinforced_motor',
        'create_new_age:advanced_motor',
        [
          cd_step_deploying(iner_2, iner_2, 'createaddition:superconducting_spool'),
          cd_step_deploying(iner_2, iner_2, 'createdelightcore:magnetic_mechanism'),
          e.recipes.create.filling(iner_2, [iner_2, FluidIngredients('c:molten_neodymium', 360)]),
        ]
      );
    }
  );
  run(
    [
      'create_new_age:reactor_casing',
      'northstar:titanium_sheetmetal',
      'createmetallurgy:graphite',
      'alexscavesup:polymer_plate',
    ],
    () => {
      e.recipes.create.sequenced_assembly(
        'create_new_age:reactor_casing',
        'northstar:titanium_sheetmetal',
        [
          cd_step_deploying(iner_1, iner_1, 'createmetallurgy:graphite'),
          cd_step_deploying(iner_1, iner_1, 'alexscavesup:polymer_plate'),
          cd_step_pressing(iner_1, iner_1),
        ]
      );
    }
  );
  run(['create_new_age:reactor_glass', 'create_new_age:reactor_casing'], () => {
    e.custom({
      type: 'create:item_application',
      ingredients: [cd_item_in('create_new_age:reactor_casing'), cd_item_in('#c:glass')],
      results: [cd_item_out('create_new_age:reactor_glass')],
    }).id('createdelightcore:item_application/reactor_glass');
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
  add('create_new_age:nuclear/hazmat_suit', [
    'alexscavesup:hazmat_mask',
    'alexscavesup:hazmat_chestplate',
    'alexscavesup:hazmat_leggings',
    'alexscavesup:hazmat_boots',
  ]);
  add('createaddition:high_current_spools', [
    'createaddition:gold_spool',
    'createaddition:electrum_spool',
  ]);
  add('create_new_age:stops_radiation', ['createdelightcore:forge_steel_casing']);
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
  add('create_new_age:stops_radiation', ['mbd2:reactor', 'mbd2:reactor_vent']);
});
