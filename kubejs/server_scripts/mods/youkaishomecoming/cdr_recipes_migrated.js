// priority: 900
// 由 CDR main 自动提取的增量（Youkai's Homecoming）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['youkaishomecoming:mio', 'createdelightcore:vinegar', 'vintagedelight:organic_mash'], () => {
    e.recipes.youkaishomecoming
      .simple_fermentation(
        ['#c:mushrooms'],
        Fluid.of('youkaishomecoming:mio', 1000),
        Fluid.of('createdelightcore:vinegar', 1000),
        [
          'vintagedelight:organic_mash',
          'vintagedelight:organic_mash',
          'vintagedelight:organic_mash',
          'vintagedelight:organic_mash',
        ],
        2400
      )
      .id('createdelightcore:vinegar');
  });
  run(['minecraft:sugar', 'minecraft:water', 'createdelightcore:yeast'], () => {
    e.recipes.youkaishomecoming
      .simple_fermentation(
        ['#c:mushrooms', '#c:flour', 'minecraft:sugar'],
        Fluid.of('minecraft:water', 250),
        Fluid.of('createdelightcore:yeast', 250),
        [],
        2400
      )
      .id('createdelightcore:simple_fermentation/yeast');
  });
  run(['minecraft:water', 'createcafe:coffee_grounds', 'createdelightcore:macchiato_fluid'], () => {
    e.recipes.farmersrespite
      .brewing(
        { fluid: 'minecraft:water', count: 1000 },
        ['#c:cream', 'createcafe:coffee_grounds'],
        { fluid: 'createdelightcore:macchiato_fluid', count: 1000 },
        200,
        0.35
      )
      .id('createdelightcore:brewing/macchiato_fluid_from_water');
  });
  run(['brewinandchewin:jerky'], () => {
    e.recipes.youkaishomecoming.drying_rack('brewinandchewin:jerky', '#c:meat/raw', 9600);
  });
  run(
    [
      'minecraft:rose_bush',
      'minecraft:poppy',
      'youkaishomecoming:red_circle_danmaku',
      'butchercraft:blood_fluid',
      'youkaishomecoming:scarlet_mist',
    ],
    () => {
      e.recipes.youkaishomecoming
        .simple_fermentation(
          [
            'minecraft:rose_bush',
            'minecraft:rose_bush',
            'minecraft:poppy',
            'youkaishomecoming:red_circle_danmaku',
            'youkaishomecoming:red_circle_danmaku',
          ],
          Fluid.of('butchercraft:blood_fluid', 1000),
          Fluid.of('youkaishomecoming:scarlet_mist', 1000),
          [],
          3600
        )
        .id('youkaishomecoming:scarlet_mist');
    }
  );
  run(['vintagedelight:cucumber_noodles'], () => {
    e.recipes.farmersdelight.cutting('vintagedelight:cucumber_noodles', '#c:tools/knives', [
      '2x youkaishomecoming:cucumber_slice',
    ]);
  });
  run(
    [
      'minecraft:salmon_bucket',
      'minecraft:water_bucket',
      'minecraft:bone_meal',
      'oceanic_delight:salmon_eggs',
    ],
    () => {
      e.recipes.farmersdelight
        .cutting('minecraft:salmon_bucket', '#c:tools/knives', [
          'minecraft:water_bucket',
          '2x farmersdelight:salmon_slice',
          'minecraft:bone_meal',
          CreateItem.of('oceanic_delight:salmon_eggs', 0.5),
        ])
        .id('youkaishomecoming:roe');
    }
  );
  run(['farmersrespite:yellow_tea_leaves', 'youkaishomecoming:white_tea_leaves'], () => {
    e.recipes.minecraft.smoking(
      Item.of('farmersrespite:yellow_tea_leaves'),
      'youkaishomecoming:white_tea_leaves'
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
  add('curios:head', ['youkaishomecoming:camellia']);
  add('c:tea_leaves/green', ['farmersrespite:green_tea_leaves']);
  add('c:tea_leaves/oolong', ['farmersrespite:yellow_tea_leaves']);
  add('c:tea_leaves/black', ['farmersrespite:black_tea_leaves']);
  add('minecraft:ice', ['youkaishomecoming:ice_cube']);
  add('c:roe', ['oceanic_delight:salmon_eggs', 'oceanic_delight:ancient_fish_eggs']);
  add('c:tropical', ['minecraft:tropical_fish', 'crabbersdelight:tropical_fish_slice']);
  add('minecraft:fishes', [
    'youkaishomecoming:roasted_lamprey',
    'youkaishomecoming:raw_lamprey_fillet',
    'youkaishomecoming:roasted_lamprey_fillet',
    'youkaishomecoming:raw_tuna',
    'youkaishomecoming:seared_tuna',
    'youkaishomecoming:raw_tuna_slice',
    'youkaishomecoming:seared_tuna_slice',
    'youkaishomecoming:otoro',
    'crabbersdelight:cooked_tropical_fish',
    'farmersdelight:cod_slice',
    'farmersdelight:cooked_cod_slice',
    'crabbersdelight:tropical_fish_slice',
    'crabbersdelight:cooked_tropical_fish_slice',
    'alexsdelight:raw_catfish_slice',
    'alexsdelight:cooked_catfish_slice',
    'farmersdelight:salmon_slice',
    'farmersdelight:cooked_salmon_slice',
  ]);
  add('c:raw_fishes', [
    'youkaishomecoming:raw_lamprey',
    'youkaishomecoming:raw_lamprey_fillet',
    'youkaishomecoming:raw_tuna',
    'youkaishomecoming:raw_tuna_slice',
    'youkaishomecoming:otoro',
    'alexsmobsup:raw_catfish',
    'alexsdelight:raw_catfish_slice',
    'alexsmobsup:flying_fish',
    'alexscavesup:tripodfish',
    'alexscavesup:lanternfish',
  ]);
  add('c:pufferfish', ['minecraft:pufferfish', 'crabbersdelight:pufferfish_slice']);
  add('createdelightcore:raw_radgill', ['cavesdelight:radgill_slice', 'alexscavesup:radgill']);
});
