ServerEvents.tags('item', (e) => {
  e.remove('c:dough', ['create:dough']);
  e.remove('c:dough/wheat', ['create:dough']);
  e.remove('c:eggs', ['alexsmobsup:emu_egg']);
  e.add('c:chorus_fruits', ['ends_delight:chorus_fruit_grain', 'minecraft:chorus_fruit']);
});

ServerEvents.recipes((e) => {
  remove_recipes_id(e, [
    'create:milling/wheat',
    'create_central_kitchen:crafting/dough_4',
    'create_central_kitchen:crafting/dough_3',
    'create_central_kitchen:crafting/dough_2',
    'create_central_kitchen:crafting/dough_1',
    'farmersdelight:wheat_dough_from_water',
    'farmersdelight:wheat_dough_from_water_alternative',
    'create:mixing/wheat_dough_egg_create',
    'minecraft:bread',
    'quark:tweaks/crafting/utility/bent/bread',
    'farmersdelight:cutting/tag_dough',
    'culturaldelights:cooking/raw_pasta',
    'refurbished_furniture:combining/wheat_flour',
    'refurbished_furniture:baking/sea_salt',
    'refurbished_furniture:dough',
    'vintagedelight:oat_dough_from_water',
    'mynethersdelight:crafting/ghast_dough',
    'ratatouille:cutting/wheat_seeds',
    'vintagedelight:cutting/oat_cutting',
    'vintagedelight:create/milling/oat',
    'farmersdelight:rice',
    'farmersdelight:integration/create/milling/rice_panicle',
    'farmersdelight:integration/create/milling/wild_rice',
    'ratatouille:threshing/rice_panicle',
    'vintagedelight:oat_bread',
    'vintagedelight:bread_from_smoking',
    'vintagedelight:bread_from_smelting',
    'ratatouille:threshing/wheat_kernels',
    'vintagedelight:oatmeal_cookie',
    'farmersdelight:wheat_dough_from_egg',
  ]);
  // 脱粒
  threshing(e, 'minecraft:wheat', [
    '2x ratatouille:wheat_kernels',
    '2x ratatouille:wheat_kernels',
    'farmersdelight:straw',
  ]);
  threshing(
    e,
    'vintagedelight:oat',
    [
      '2x vintagedelight:raw_oats',
      '2x vintagedelight:raw_oats',
      'farmersdelight:straw',
    ],
    300
  );
  threshing(
    e,
    'farmersdelight:rice_panicle',
    [
      '3x farmersdelight:rice',
      '3x farmersdelight:rice',
      'farmersdelight:straw',
    ],
    400
  );
  // 蛋液适配（KubeJS 的 emptying 绑定不支持流体结果，直接写 Create 原生 JSON）
  e.custom({
    type: 'create:emptying',
    ingredients: [{ tag: 'c:eggs' }],
    results: [
      { id: 'createdelightcore:egg_yolk', amount: 250 },
      { id: 'ratatouille:egg_shell' },
    ],
  }).id('createdelightcore:emptying/yolk');
  e.custom({
    type: 'create:emptying',
    ingredients: [{ tag: 'c:bigger_eggs' }],
    results: [
      { id: 'createdelightcore:egg_yolk', amount: 1000 },
      { id: 'ratatouille:egg_shell' },
    ],
  }).id('createdelightcore:emptying/more_yolk');
  //人工蛋液适配
  e.recipes.create
    .mixing(Fluid.of('createdelightcore:artificial_egg_yolk', 250), [
      Fluid.of('createdelightcore:soya_milk', 250),
      Fluid.of('createdelightcore:slime', 30),
    ])
    .id('createdelightcore:mixing/artificial_egg_yolk');
  // 面团相关
  // 恶魂面团
  e.recipes.kubejs
    .shapeless('2x mynethersdelight:ghast_dough', [
      '#c:eggs',
      'mynethersdelight:ghasmati',
      'mynethersdelight:ghasmati',
      '#c:eggs',
    ])
    .id('createdelightcore:crafting/ghast_dough_manual_only');
  e.recipes.create
    .mixing('mynethersdelight:ghast_dough', [
      FluidIngredients('c:egg_yolk', 100),
      'mynethersdelight:ghasmati',
    ])
    .id('createdelightcore:mixing/ghast_dough');
  // 燕麦面团
  e.recipes.create
    .mixing('vintagedelight:oat_dough', [
      FluidIngredients('c:egg_yolk', 50),
      'vintagedelight:raw_oats',
    ])
    .id('createdelightcore:mixing/oat_dough');
  e.recipes.minecraft
    .smoking(Item.of('createdelightcore:oat_bread'), 'vintagedelight:oat_dough')
    .id('createdelightcore:bread_from_smoking');
  e.recipes.minecraft
    .smelting(Item.of('createdelightcore:oat_bread'), 'vintagedelight:oat_dough')
    .id('createdelightcore:bread_from_smelting');
  // 燕麦相关食物合成
  e.replaceInput(
    { id: 'vintagedelight:fruity_granola_bar' },
    'vintagedelight:raw_oats',
    'vintagedelight:oat_dough'
  );
  e.replaceInput(
    { id: 'vintagedelight:deluxe_granola_bar' },
    'vintagedelight:raw_oats',
    'vintagedelight:oat_dough'
  );
  e.replaceInput(
    { id: 'vintagedelight:chocolate_granola_bar' },
    'vintagedelight:raw_oats',
    'vintagedelight:oat_dough'
  );
  e.replaceInput(
    { id: 'vintagedelight:deluxe_granola_bar' },
    'minecraft:cocoa_beans',
    '#c:bars/chocolate'
  );
  e.replaceInput(
    { id: 'vintagedelight:chocolate_granola_bar' },
    'minecraft:cocoa_beans',
    '#c:bars/chocolate'
  );
  // 山竹糕合成
  e.recipes.farmersdelight
    .cooking('meals', [
        'farmersdelight:rice',
        'minecraft:sugar',
        'minecraft:sugar',
        'fruitsdelight:mangosteen',
        'fruitsdelight:mangosteen',
      ],
      'fruitsdelight:mangosteen_cake',
      1.0,
      200
    )
    .id('createdelightcore:cooking/mangosteen_cake');
});
