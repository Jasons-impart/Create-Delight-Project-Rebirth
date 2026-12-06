// priority: 900
// 由 CDR main 自动提取的增量（Create vintage improvements）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['create:polished_rose_quartz', 'create:rose_quartz'], () => {
    e.recipes.createmetallurgy
      .grinding(
        ['2x create:polished_rose_quartz', CreateItem.of('create:polished_rose_quartz', 0.5)],
        'create:rose_quartz'
      )
      .id('createdelightcore:grinder_polishing/rose_quartz');
  });
  run(['createutilities:polished_amethyst', 'minecraft:amethyst_shard'], () => {
    // e.recipes.vintageimprovements.polishing(
    //     [
    //         '2x createutilities:polished_amethyst',
    //         CreateItem.of('createutilities:polished_amethyst', 0.5)
    //     ],
    //     'minecraft:amethyst_shard',
    //     100, 1, true
    // ).id("createdelightcore:sandpaper_polishing/polished_amethyst");
  });
  run(['createutilities:polished_amethyst', 'minecraft:amethyst_shard'], () => {
    e.recipes.createmetallurgy
      .grinding(
        [
          '2x createutilities:polished_amethyst',
          CreateItem.of('createutilities:polished_amethyst', 0.5),
        ],
        'minecraft:amethyst_shard'
      )
      .id('createdelightcore:sandpaper_polishing/polished_amethyst');
  });
  run(['minecraft:netherite_ingot'], () => {
    e.recipes.createaddition
      .rolling('minecraft:netherite_ingot', '2x vintageimprovements:netherite_rod')
      .id('createdelightcore:rolling/netherite_ingot');
  });
  run(['vintageimprovements:netherite_sheet'], () => {
    e.recipes.createaddition
      .rolling('vintageimprovements:netherite_sheet', '2x vintageimprovements:netherite_wire')
      .id('createdelightcore:rolling/netherite_sheet');
  });
  run(
    [
      'vintageimprovements:spring_coiling_machine',
      'create:iron_sheet',
      'vintageimprovements:spring_coiling_machine_wheel',
      'create:andesite_casing',
      'createaddition:iron_rod',
    ],
    () => {
      e.recipes.kubejs
        .shaped('vintageimprovements:spring_coiling_machine', ['CA ', 'ABD', 'CA '], {
          A: 'create:iron_sheet',
          B: 'vintageimprovements:spring_coiling_machine_wheel',
          C: 'create:andesite_casing',
          D: 'createaddition:iron_rod',
        })
        .id('createdelightcore:craft/spring_coiling_machine');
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
  add('c:spring/below_500', [
    'vintageimprovements:tin_spring',
    'vintageimprovements:golden_spring',
    'vintageimprovements:electrum_spring',
    'vintageimprovements:brass_spring',
    'vintageimprovements:bronze_spring',
    'vintageimprovements:andesite_spring',
    'vintageimprovements:zinc_spring',
    'vintageimprovements:copper_spring',
    'vintageimprovements:vanadium_spring',
    'vintageimprovements:silver_spring',
  ]);
  add('c:spring/between_500_2_1000', [
    'vintageimprovements:iron_spring',
    'vintageimprovements:steel_spring',
    'vintageimprovements:blaze_spring',
  ]);
  add('c:spring/over_1000', [
    'vintageimprovements:nethersteel_spring',
    'vintageimprovements:netherite_spring',
  ]);
});
