ServerEvents.recipes((e) => {
  const { kubejs, create } = e.recipes;
  remove_recipes_id(e, [
    'create_bic_bit:mixing/mayonnaise_recipe',
    'create_bic_bit:mixing/sunflower_seeds_recipe',
    'create_bic_bit:mixing/frying_oil_recipe',
    'create_bic_bit:mixing/ketchup_recipe',
    'create_bic_bit:deep_frying/ice_recipe',
    'create_bic_bit:mixing/curdled_milk',
    'create_bic_bit:compacting/unripe_cheese',
    'create_deepfried:mixing/raw_springroll',
    'create_deepfried:compat/farmersdelight/mixing/raw_springroll',
    'create_deepfried:deep_frying/springroll',
    'create_deepfried:compat/farmersdelight/mixing/raw_onion_rings',
    'create_deepfried:compat/farmersdelight/deep_frying/onion_rings',
    'create_bic_bit:compat/farmersdelight/frikandel_recipe2',
    'create_bic_bit:compat/farmersdelight/kroket_recipe2',
    'create_bic_bit:compat/farmersdelight/bitterballen_recipe2',
    'create_bic_bit:deep_frying/bitterballen_recipe_2',
    'create_bic_bit:deep_frying/enderball_recipe',
    'create_deepfried:deep_frying/corn_dog',
    'create_bic_bit:deep_frying/froglightverdant',
    'create_bic_bit:deep_frying/froglightpearlescent',
    'create_bic_bit:deep_frying/froglightochre',
    'createdieselgenerators:basin_fermenting/golden_carrot',
    'createdieselgenerators:basin_fermenting/golden_apple',
    'create_bic_bit:mixing/ketchup',
    'create_bic_bit:compat/farmersdelight/raw_churros',
    'create_bic_bit:mixing/mayonnaise',
    'create:empty_youkaishomecoming_mayonnaise_bottle_of_youkaishomecoming_flowing_mayonnaise',
    'create_deepfried:deep_frying/donut',
    'create_deepfried:compat/farmersdelight/deep_frying/arancini',
    'create_bic_bit:compat/farmersdelight/ketchup',
    'create_bic_bit:mixing/frying_oil',
    'create_bic_bit:filling/ketchup_bottle',
    'create_bic_bit:emptying/ketchup',
    'create_bic_bit:mixing/raw_churros',
    'create_bic_bit:mixing/raw_cheese_souffle',
    'create_bic_bit:filling/ketchup_kroket_sandwich',
    'create_bic_bit:filling/mayonnaise_ketchup_kroket_sandwich',
    'create_bic_bit:mixing/raw_eggball',
    'create_bic_bit:mixing/raw_kroket',
    'create_bic_bit:compat/farmersdelight/kroket',
    'create_bic_bit:mixing/raw_eggball',
    'create_bic_bit:mixing/raw_frikandel',
    'create_bic_bit:compat/farmersdelight/frikandel',
    'create_bic_bit:filling/ketchup_frikandel_sandwich',
    'create_bic_bit:filling/mayonnaise_ketchup_frikandel_sandwich',
    'create_bic_bit:filling/wrapped_ketchup_fries',
    'create_bic_bit:filling/wrapped_mayonnaise_ketchup_fries',
    'create_bic_bit:deep_frying/enderball',
    'create_deepfried:compat/farmersdelight/mixing/raw_tempura',
    'create_deepfried:mixing/raw_tempura',
  ]);
  remove_recipes_output(e, [
    'create_bic_bit:cheese_souffle',
    'create_bic_bit:kroket',
    'create_bic_bit:eggball',
    'create_bic_bit:frikandel',
    'create_bic_bit:churros',
    'create_deepfried:yuca',
    'create_deepfried:apple_slices',
    'create_bic_bit:unripe_cheese_wedge',
    'create_bic_bit:young_cheese_wedge',
    'create_bic_bit:aged_cheese_wedge',
    'create_deepfried:yuca_fries',
    'create_deepfried:apfelkuchle',
    'create_deepfried:panzerotto',
    'create_deepfried:blooming_onion',
    'create_deepfried:fried_chicken',
    'create_deepfried:fish_and_chips',
    'create_deepfried:chicken_nuggets',
    'create_deepfried:tempura',
    'create_deepfried:berliner',
    'create_deepfried:deepfried_chocolate_bar',
    'create_bic_bit:raw_fries',
    'create_bic_bit:fries',
    'create_bic_bit:oliebollen',
    'create_bic_bit:crystallised_oil',
    'create_deepfried:calamari',
  ]);
  e.replaceInput(
    {},
    Fluid.of('create_bic_bit:frying_oil'),
    Fluid.of('createdieselgenerators:plant_oil')
  );
  create
    .mixing('create_bic_bit:raw_churros', ['bakeries:flour', 'minecraft:sugar', Fluid.water(100)])
    .id('createdelightcore:mixing/raw_churros');
  create
    .mixing(Fluid.of('create_bic_bit:mayonnaise', 250), [
      FluidIngredients('c:egg_yolk', 100),
      Fluid.of('createdieselgenerators:plant_oil', 250),
    ])
    .id('createdelightcore:mixing/mayonnaise_recipe');
  create
    .mixing(Fluid.of('create_bic_bit:curdled_milk', 1000), [
      Fluid.of('createdelightcore:vinegar', 250),
      Fluid.of('minecraft:milk', 1000),
      'createdelightcore:dry_yeast',
    ])
    .heated()
    .id('createdelightcore:mixing/curdled_milk');
  create
    .compacting('vintagedelight:cheese_curds', Fluid.of('create_bic_bit:curdled_milk', 250))
    .id('createdelightcore:compacting/cheese_curds');
  threshing(e, 'minecraft:sunflower', [
    '2x create_bic_bit:sunflower_seeds',
    CreateItem.of('2x create_bic_bit:sunflower_seeds', 0.5),
    'createaddition:biomass',
  ]);
  create
    .compacting(
      Fluid.of('createdieselgenerators:plant_oil', 500),
      '2x create_bic_bit:crushed_sunflower_seeds'
    )
    .id('createdelightcore:compacting/plant_oil_from_crushed_sunflower_seeds');
  create
    .mixing(Fluid.of('create_bic_bit:stamppot', 250), [
      '4x minecraft:baked_potato',
      '2x someassemblyrequired:chopped_carrot',
      'someassemblyrequired:sliced_onion',
    ])
    .id('createdelightcore:compat/farmersdelight/stamppot_recipe2');
  create
    .mixing('create_bic_bit:raw_cheese_souffle', [
      '#c:cheese',
      'bakeries:flour',
      FluidIngredients('c:egg_yolk', 100),
    ])
    .id('createdelightcore:mixing/raw_cheese_souffle');
  create
    .mixing('create_bic_bit:sweet_dough', [
      Fluid.of('create:honey', 100),
      'farmersdelight:wheat_dough',
    ])
    .id('createdelightcore:compat/farmersdelight/sweet_dough_recipe2');
  create
    .mixing('create_bic_bit:raw_frikandel', [
      '#c:meat/processed/raw',
      'bakeries:flour',
      FluidIngredients('c:egg_yolk', 100),
    ])
    .id('createdelightcore:mixing/frikandel_recipe');
  create
    .mixing('create_bic_bit:raw_kroket', [
      '#c:meat/processed/raw',
      '2x bakeries:flour',
      'createdelightcore:butter',
      FluidIngredients('c:egg_yolk', 100),
    ])
    .id('createdelightcore:mixing/kroket_recipe');
  create
    .mixing('2x create_bic_bit:raw_bitterballen', [
      '#c:meat/processed/raw',
      'bakeries:flour',
      'createdelightcore:butter',
      FluidIngredients('c:egg_yolk', 100),
    ])
    .id('createdelightcore:mixing/bitterballen_recipe');
  create
    .mixing('create_bic_bit:raw_eggball', [
      'mynethersdelight:boiled_egg',
      'bakeries:flour',
      Fluid.of('minecraft:water', 50),
    ])
    .id('createdelightcore:mixing/raw_eggball');

  //deepfried
  create
    .mixing('create_deepfried:raw_tempura', [
      'bakeries:flour',
      '#c:seafood',
      Fluid.of('minecraft:water', 50),
    ])
    .id('createdelightcore:compat/farmersdelight/mixing/raw_tempura');
  create
    .mixing('createdelightcore:unfried_calamari', [
      'bakeries:flour',
      'createdelightcore:raw_calamari',
      Fluid.of('minecraft:water', 50),
    ])
    .id('createdelightcore:mixing/unfried_calamari');
  create
    .mixing('create_deepfried:raw_tempura', [
      'bakeries:flour',
      '3x #c:vegetables',
      Fluid.of('minecraft:water', 50),
    ])
    .id('createdelightcore:mixing/raw_tempura');
  create
    .mixing('create_deepfried:raw_onion_rings', [
      'someassemblyrequired:sliced_onion',
      'bakeries:flour',
      Fluid.of('minecraft:water', 50),
    ])
    .id('createdelightcore:compat/farmersdelight/mixing/raw_onion_rings2');
  create
    .filling('createdelightcore:mayo_corn_dog', [
      'create_deepfried:corn_dog',
      Fluid.of('create_bic_bit:mayonnaise', 250),
    ])
    .id('createdelightcore:filling/mayo_corn_dog');
  create
    .filling('corn_delight:classic_corn_dog', [
      'createdelightcore:ketchup_corn_dog',
      Fluid.of('create_bic_bit:mayonnaise', 250),
    ])
    .id('createdelightcore:filling/classic_corn_dog_from_ketchup_corn_dog');

  kubejs
      .shapeless('create_bic_bit:wrapped_coated_churros', [
        'create_bic_bit:coated_churros',
        'minecraft:paper',
      ])
    .id('createdelightcore:crafting/wrapped_coated_churros');
  cd_deploy('create_bic_bit:wrapped_coated_churros', [
      'create_bic_bit:coated_churros',
      'minecraft:paper',
    ])
    .id('createdelightcore:deploying/wrapped_coated_churros');
  cd_deploy('create_deepfried:raw_donut', ['farmersdelight:wheat_dough', 'minecraft:stick'])
    .id('createdelightcore:deploying/raw_donut');
});

ServerEvents.tags('minecraft:item', (e) => {
  e.removeAllTagsFrom([
    'create_bic_bit:unripe_cheese_wedge',
    'create_bic_bit:young_cheese_wedge',
    'create_bic_bit:aged_cheese_wedge',
    'create_deepfried:yuca',
    'create_deepfried:apple_slices',
  ]);
  e.add('c:seafood', [
    '#minecraft:fishes',
    '#crabbersdelight:lobster',
    '#crabbersdelight:crab',
    '#crabbersdelight:shrimps',
  ]);
});
LootJS.modifiers((e) => {
  e.addBlockModifier('minecraft:dead_bush').removeLoot('create_deepfried:yuca');
  e.addBlockModifier('minecraft:sunflower').removeLoot('create_bic_bit:sunflower_seeds');
});
ServerEvents.tags('minecraft:item', (e) => {
  e.add('c:mayonnaise', ['create_bic_bit:mayonnaise_bottle']);
  e.removeAllTagsFrom([
    'create_bic_bit:unripe_cheese',
    'create_bic_bit:waxed_unripe_cheese',
    'create_bic_bit:young_cheese',
    'create_bic_bit:waxed_young_cheese',
    'create_bic_bit:aged_cheese',
    'create_bic_bit:waxed_aged_cheese',
    'create_bic_bit:unripe_cheese_wedge',
    'create_bic_bit:young_cheese_wedge',
    'create_bic_bit:aged_cheese_wedge',
  ]);
});
