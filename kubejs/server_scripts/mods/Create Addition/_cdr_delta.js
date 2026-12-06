// priority: 900
// 由 CDR main 自动提取的增量（Create Addition）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['create:copper_sheet', 'createaddition:zinc_sheet', 'createaddition:copper_rod'], () => {
    e.recipes.minecraft
      .crafting_shaped('2x createaddition:capacitor', [' A ', ' B ', ' C '], {
        A: 'create:copper_sheet',
        B: 'createaddition:zinc_sheet',
        C: 'createaddition:copper_rod',
      })
      .id('createdelightcore:crafting/capacitor');
  });
  run(['create:andesite_alloy'], () => {
    e.recipes.kubejs
      .shapeless('2x createaddition:large_connector', [
        '#c:rods/electric',
        'create:andesite_alloy',
        'create:andesite_alloy',
        '#c:slimeballs',
      ])
      .id('createdelightcore:crafting/large_connector_electrum');
  });
  run(
    ['createaddition:modular_accumulator', 'create:brass_sheet', 'createaddition:capacitor'],
    () => {
      e.recipes.create.sequenced_assembly(
        'createaddition:modular_accumulator',
        'create:brass_sheet',
        [
          e.recipes.vintageimprovements.curving(iner, iner),
          cd_step_deploying(iner, iner, '#c:wires/electric'),
          cd_step_deploying(iner, iner, 'createaddition:capacitor'),
          cd_step_deploying(iner, iner, 'create:brass_sheet'),
        ]
      );
    }
  );
  run(
    [
      'createaddition:alternator',
      'createaddition:copper_spool',
      'create_sa:copper_magnet',
      'createaddition:iron_rod',
      'createaddition:copper_wire',
    ],
    () => {
      e.recipes.create.sequenced_assembly(
        'createaddition:alternator',
        'createaddition:copper_spool',
        [
          cd_step_deploying(iner_3, iner_3, 'create_sa:copper_magnet'),
          cd_step_deploying(iner_3, iner_3, 'createaddition:iron_rod'),
          cd_step_deploying(iner_3, iner_3, 'createaddition:copper_wire'),
        ]
      );
    }
  );
  run(
    [
      'createaddition:electric_motor',
      'create_sa:copper_magnet',
      'createaddition:copper_spool',
      'createaddition:iron_rod',
      'createaddition:copper_wire',
    ],
    () => {
      e.recipes.create.sequenced_assembly(
        'createaddition:electric_motor',
        'create_sa:copper_magnet',
        [
          cd_step_deploying(iner_4, iner_4, 'createaddition:copper_spool'),
          cd_step_deploying(iner_4, iner_4, 'createaddition:iron_rod'),
          cd_step_deploying(iner_4, iner_4, 'createaddition:copper_wire'),
        ]
      );
    }
  );
  run(
    [
      'createaddition:portable_energy_interface',
      'create:brass_casing',
      'createaddition:copper_spool',
    ],
    () => {
      e.recipes.kubejs
        .shapeless('createaddition:portable_energy_interface', [
          '#c:spring/below_500',
          'create:brass_casing',
          'createaddition:copper_spool',
        ])
        .id('createdelightcore:crafting/portable_energy_interface');
    }
  );
  run(
    [
      'vvaddon:mine_ingot',
      'createaddition:electrum_ingot',
      'createdelightcore:sky_solution',
      'createaddition:capacitor',
      'createdelightcore:bleak_electron_tube',
    ],
    () => {
      e.recipes.create.sequenced_assembly('vvaddon:mine_ingot', 'createaddition:electrum_ingot', [
        e.recipes.create.filling(incompleteSuperconductingMetal, [
          incompleteSuperconductingMetal,
          Fluid.of('createdelightcore:sky_solution', 250),
        ]),
        cd_deploy(incompleteSuperconductingMetal, [
          incompleteSuperconductingMetal,
          'createaddition:capacitor',
        ]),
        cd_deploy(incompleteSuperconductingMetal, [
          incompleteSuperconductingMetal,
          'createdelightcore:bleak_electron_tube',
        ]),
        cd_step_pressing(incompleteSuperconductingMetal, incompleteSuperconductingMetal),
      ]);
    }
  );
  run(
    [
      'createaddition:superconducting_connector',
      'ae2:singularity',
      'createaddition:large_connector',
      'vvaddon:mine_ingot',
    ],
    () => {
      e.recipes.kubejs
        .shapeless('createaddition:superconducting_connector', [
          'ae2:singularity',
          'createaddition:large_connector',
          'vvaddon:mine_ingot',
        ])
        .id('createdelightcore:crafting/superconducting_connector');
    }
  );
  run(['vvaddon:mine_ingot'], () => {
    e.recipes.createaddition.rolling(
      'vvaddon:mine_ingot',
      '2x createaddition:superconducting_wire'
    );
  });
  run(
    [
      'createaddition:superconducting_spool',
      'createaddition:superconducting_wire',
      'createaddition:spool',
    ],
    () => {
      e.recipes.kubejs
        .shaped('createaddition:superconducting_spool', [' A ', 'ABA', ' A '], {
          A: 'createaddition:superconducting_wire',
          B: 'createaddition:spool',
        })
        .id('createdelightcore:crafting/superconducting_spool');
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
  add('c:wires/electric', [
    'createaddition:electrum_wire',
    'createaddition:gold_wire',
    'vintageimprovements:silver_wire',
  ]);
  add('c:rods/electric', [
    'createaddition:electrum_rod',
    'createaddition:gold_rod',
    'vintageimprovements:silver_rod',
  ]);
  add('c:ingots/electric', [
    'createaddition:electrum_ingot',
    'minecraft:gold_ingot',
    'iceandfire:silver_ingot',
  ]);
  add('curios:bracelet', ['createaddition:electrum_amulet']);
  add('c:storage_blocks', ['createaddition:electrum_block']);
  add('minecraft:mineable/pickaxe', [
    'createaddition:electrum_block',
    'createaddition:superconducting_connector',
  ]);
  add('minecraft:needs_iron_tool', [
    'createaddition:electrum_block',
    'createaddition:superconducting_connector',
  ]);
});
