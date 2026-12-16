ServerEvents.recipes((e) => {
  
  e.recipes.kubejs
    .shapeless('createdelightcore:fragment_of_border', [
      'alexsmobsup:shattered_dimensional_carver',
      'ae2:singularity',
    ])
    .keepIngredient('alexsmobsup:shattered_dimensional_carver')
    .id('createdelightcore:fragment_of_border_from_shattered_dimensional_carver');
  e.recipes.kubejs
    .shapeless('alexsmobsup:kangaroo_burger', [
      'someassemblyrequired:burger_bun',
      '2x #alexsdelight:cooked_kangaroo',
      '#c:salad_ingredients/cabbage',
      'minecraft:carrot',
    ])
    .id('createdelightcore:kangaroo_burger');
  remove_recipes_id(e, [
    'alexsmobsup:banana_crate',
    'alexsmobsup:bananas',
    'alexsmobsup:mosquito_repellent_stew',
    'alexsmobsup:kangaroo_burger',
  ]);

  if (Platform.isLoaded('alexsdelight') && Platform.isLoaded('amfd')) {
    remove_recipes_id(e, ['alexsdelight:barbecue_on_a_stick']);
    e.recipes.kubejs
      .shapeless('2x farmersdelight:barbecue_stick', [
        'farmersdelight:tomato',
        'farmersdelight:onion',
        'amfd:singular_cooked_moose_rib',
        'minecraft:cooked_chicken',
        'minecraft:stick',
        'minecraft:stick',
      ])
      .id('alexsdelight:barbecue_on_a_stick');
  }
});
