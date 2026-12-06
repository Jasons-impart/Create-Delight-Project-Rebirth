ServerEvents.recipes((e) => {
  remove_recipes_id(e, [
    'create:mixing/chocolate',
    'create:compacting/chocolate',
    'create:crafting/curiosities/cake',
    'minecraft:cake',
    'farmersdelight:cake_from_slices',
    'farmersdelight:cake_from_milk_bottle',
    'create_central_kitchen:crafting/chocolate_cake_from_slices',
    'farmersrespite:coffee_cake',
    'create_central_kitchen:crafting/coffee_cake_from_dough',
    'create_central_kitchen:mixing/coffee_cake',
    'farmersrespite:coffee_cake_from_slices',
    'create_central_kitchen:cutting/chocolate_cake_slice',
    'neapolitan:cake',
    'ratatouille:smoking/solid_sugar_block',
    'luncheonmeatsdelight:integration/create/mixing/flesh_mud',
    'luncheonmeatsdelight:integration/create/mixing/flesh_mud_2',
    'ratatouille:smoking/cake_mold_baked',
  ]);
  // 肉酱配方修改
  e.recipes.create
    .mixing(Fluid.of('luncheonmeatsdelight:flesh_mud', 250), [
      '#c:meat/raw',
      '#c:salt',
      'bakeries:flour',
    ])
    .id('createdelightcore:mixing/mince_meat');

  // 蛋糕相关
  baking(e, 'ratatouille:cake_mold_filled', 'ratatouille:cake_mold_baked', 1, 'food', 600);
  e.recipes.create
    .mixing(Fluid.of('createdelightcore:cake_batter', 1000), [
      FluidIngredients('c:milk', 250),
      FluidIngredients('c:egg_yolk', 250),
      '2x bakeries:flour',
      'minecraft:sugar',
    ])
    .id('createdelightcore:mixing/cake_batter');
  e.recipes.create
    .filling('ratatouille:cake_mold_filled', [
      'ratatouille:cake_mold',
      Fluid.of('createdelightcore:cake_batter', 500),
    ])
    .id('createdelightcore:filling/cake_mold_filled');

  e.recipes.create
    .filling('neapolitan:chocolate_cake', [
      'ratatouille:cake_base',
      Fluid.of('create:chocolate', 1000),
    ])
    .id('createdelightcore:filling/chocolate_cake');
  e.recipes.create
    .sequenced_assembly('farmersrespite:coffee_cake', 'ratatouille:cake_base', [
      e.recipes.create.filling('ratatouille:cake_base', [
        'ratatouille:cake_base',
        Fluid.of('createdelightcore:espresso_fluid', 1000),
      ]),
      cd_deploy('ratatouille:cake_base', [
        'ratatouille:cake_base',
        'createcafe:roasted_coffee_beans',
      ]),
    ])
    .transitionalItem('ratatouille:cake_base')
    .loops(1)
    .id('createdelightcore:sequenced_assembly/coffee_cake');
  let iner = 'ratatouille:cake_base';
  e.recipes.create
    .sequenced_assembly('mynethersdelight:magma_cake_block', 'ratatouille:cake_base', [
      e.recipes.create.filling(iner, [iner, Fluid.lava(250)]),
      cd_step_deploying(iner, iner, 'minecraft:gunpowder'),
      cd_deploy([iner, 'minecraft:bucket'], [iner, 'mynethersdelight:hot_cream']),
      cd_step_deploying(iner, iner, 'minecraft:magma_cream'),
    ])
    .transitionalItem(iner)
    .loops(1)
    .id('createdelightcore:crafting/magma_cake');
  e.recipes.create
    .mixing(Fluid.of('createdelightcore:blaze_cake_batter', 1000), [
      Fluid.of('createdelightcore:cake_batter', 1000),
      '2x create:cinder_flour',
    ])
    .id('createdelightcore:mixing/blaze_cake_batter');

  e.recipes.create
    .compacting('4x create:blaze_cake_base', [
      Fluid.of('createdelightcore:blaze_cake_batter', 1000),
    ])
    .id('createdelightcore:compacting/blaze_cake_base');
});
