ServerEvents.tags('item', (e) => {
  e.add('crabbersdelight:cooked_seafood', [
    'alexsmobsup:cooked_lobster_tail',
    'oceanic_delight:shrimp_slices',
  ]);
  e.add('crabbersdelight:raw_seafood', ['alexsmobsup:lobster_tail']);
  e.add('crabbersdelight:lobster', [
    'crabbersdelight:clawster',
    'crabbersdelight:cooked_clawster',
    'alexsmobsup:lobster_tail',
    'alexsmobsup:cooked_lobster_tail',
    'alexscavesup:trilocaris_tail',
    'alexscavesup:cooked_trilocaris_tail',
  ]);
  e.add('alexsmobsup:seal_foodstuffs', [
    'crabbersdelight:clawster',
    'crabbersdelight:cooked_crab',
    'crabbersdelight:crab',
    'crabbersdelight:crab_legs',
    'crabbersdelight:raw_clam_meat',
    'crabbersdelight:cooked_clam_meat',
    'crabbersdelight:shrimp',
    'crabbersdelight:cooked_shrimp',
    'oceanic_delight:shrimp_slices',
    'crabbersdelight:clawster',
    'crabbersdelight:cooked_clawster',
  ]);
  e.add('crabbersdelight:crab', [
    'crabbersdelight:crab',
    'crabbersdelight:cooked_crab',
    'crabbersdelight:crab_legs',
  ]);
  e.add('crabbersdelight:shrimps', [
    'crabbersdelight:shrimp',
    'crabbersdelight:cooked_shrimp',
    'oceanic_delight:shrimp_slices',
  ]);
  e.add('c:shrimps', [
    'crabbersdelight:shrimp',
    'crabbersdelight:cooked_shrimp',
    'oceanic_delight:shrimp_slices',
  ]);
  e.add('c:crab_meat', 'crabbersdelight:crab_legs');

  e.add('c:crab_leg', 'crabbersdelight:crab_legs');

  e.remove('c:milk', 'crabbersdelight:coconut_milk');
  e.remove('c:milk/milk_bottle', 'crabbersdelight:coconut_milk');
});
ServerEvents.recipes((e) => {
  remove_recipes_id(e, [
    'alexsmobsup:cooked_lobster_tail_campfire',
    'alexsmobsup:cooked_lobster_tail_smoke',
    'farmersdelight:cooking/seafood_gumbo',
    'alexsmobsup:cooked_lobster_tail',
  ]);
  e.replaceInput(
    { id: 'farmersdelight:cooking/stuffed_nautilus_shell' },
    '#c:cooked_fishes',
    '#alexsmobsup:shoebill_foodstuffs'
  );
  e.replaceInput(
    { id: 'farmersdelight:cooking/crab_cakes' },
    'crabbersdelight:crab',
    '#crabbersdelight:crab'
  );
  cutting(e, 'crabbersdelight:clawster', [
    'alexsmobsup:lobster_tail',
    CreateItem.of('alexsmobsup:lobster_tail', 0.3),
  ]);
  cutting(e, 'crabbersdelight:cooked_clawster', [
    'alexsmobsup:cooked_lobster_tail',
    CreateItem.of('alexsmobsup:cooked_lobster_tail', 0.3),
  ]);
  cutting(e, 'crabbersdelight:clam', [
    'crabbersdelight:raw_clam_meat',
    CreateItem.of('crabbersdelight:pearl', 0.5),
  ]);
  e.recipes.farmersdelight
    .cooking(
      'meals',
      [
        'crabbersdelight:crab',
        'crabbersdelight:shrimp',
        'minecraft:cooked_porkchop',
        'farmersdelight:rice',
      ],
      'crabbersdelight:seafood_gumbo',
      1.0,
      200,
      'bowl'
    )
    .id('createdelightcore:cooking/seafood_gumbo');
  e.recipes.farmersdelight
    .cooking('meals', ['alexsmobsup:lobster_tail'], 'alexsmobsup:cooked_lobster_tail', 1.0, 200)
    .id('createdelightcore:cooked_lobster_tail');
});
