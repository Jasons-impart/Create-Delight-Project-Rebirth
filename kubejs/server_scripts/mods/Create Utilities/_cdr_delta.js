// priority: 900
// 由 CDR main 自动提取的增量（Create Utilities）。每条配方都做存在性守卫，缺物品时静默跳过。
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
    ['createmetallurgy:molten_void_steel', 'ae2:ender_dust', 'createmetallurgy:molten_steel'],
    () => {
      e.recipes.createmetallurgy
        .alloying(
          Fluid.of('createmetallurgy:molten_void_steel', 90),
          ['ae2:ender_dust', Fluid.of('createmetallurgy:molten_steel', 90)]).processingTime(180).heatRequirement('superheated')
        .id('createdelightcore:alloying/molten_void_steel');
    }
  );
  run(
    [
      'createutilities:void_casing',
      'ae2:smooth_sky_stone_block',
      'createmetallurgy:molten_void_steel',
    ],
    () => {
      e.recipes.createmetallurgy.casting_in_basin(
        'createutilities:void_casing',
        ['ae2:smooth_sky_stone_block', Fluid.of('createmetallurgy:molten_void_steel', 90)],
        70,
        true
      );
    }
  );
  run(
    [
      'createutilities:void_steel_sheet',
      'ae2:ender_dust',
      'createmetallurgy:molten_tin',
      'createutilities:polished_amethyst',
    ],
    () => {
      e.recipes.create.sequenced_assembly(
        '4x createutilities:graviton_tube',
        'createutilities:void_steel_sheet',
        [
          cd_step_deploying(iner, iner, 'ae2:ender_dust'),
          cd_step_filling(iner, iner, 'createmetallurgy:molten_tin', 10),
          cd_step_deploying(iner, iner, 'createutilities:polished_amethyst'),
          cd_step_cutting(iner, iner),
        ]
      );
    }
  );
  run(
    [
      'createutilities:void_battery',
      'createaddition:modular_accumulator',
      'createutilities:graviton_tube',
    ],
    () => {
      e.recipes.create
        .item_application('createutilities:void_battery', [
          'createaddition:modular_accumulator',
          'createutilities:graviton_tube',
        ])
        .id('createdelightcore:shaped/void_battery');
    }
  );
  run(['createutilities:void_tank', 'create:fluid_tank', 'createutilities:graviton_tube'], () => {
    e.recipes.create
      .item_application('createutilities:void_tank', [
        'create:fluid_tank',
        'createutilities:graviton_tube',
      ])
      .id('createdelightcore:shaped/void_tank');
  });
  run(
    ['createutilities:void_motor', 'createutilities:void_casing', 'createutilities:graviton_tube'],
    () => {
      cd_deploy('createutilities:void_motor', [
          'createutilities:void_casing',
          'createutilities:graviton_tube',
        ])
        .id('createdelightcore:void_motor');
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
  add('c:storage_blocks', ['createutilities:void_steel_block']);
  add('c:storage_blocks/void_steel', ['createutilities:void_steel_block']);
  add('c:storage_blocks', ['createutilities:void_steel_block']);
  add('c:storage_blocks/void_steel', ['createutilities:void_steel_block']);
  add('minecraft:needs_diamond_tool', ['createutilities:void_steel_block']);
});
