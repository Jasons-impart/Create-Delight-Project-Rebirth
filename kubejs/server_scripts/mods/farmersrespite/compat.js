ServerEvents.recipes((e) => {
  remove_recipes_id(e, [
    'farmersdelight:cooking/peach_tea',
    'farmersdelight:cooking/mango_tea',
    'farmersdelight:cooking/mangosteen_tea',
    'farmersdelight:cooking/lychee_cherry_tea',
    'farmersdelight:cooking/hawberry_tea',
    'farmersrespite:filling/water_cup',
    'farmersrespite:emptying/water_cup',
    'ends_delight:food/chorus_flower_tea',
  ]);
  e.recipes.create
    .mixing(Fluid.of('fruitsdelight:peach_tea', 500), [
      Fluid.of('farmersrespite:yellow_tea', 500),
      'fruitsdelight:peach',
    ])
    .heated()
    .id('createdelightcore:mixing/flowing_peach_tea');
  brewingAndPouring(
    e,
    'farmersrespite:yellow_tea',
    ['fruitsdelight:peach', 'fruitsdelight:peach'],
    'fruitsdelight:peach_tea',
    'fruitsdelight:peach_tea'
  );
  e.recipes.create
    .mixing(Fluid.of('fruitsdelight:mango_tea', 500), [
      Fluid.of('farmersrespite:black_tea', 500),
      'fruitsdelight:mango',
    ])
    .heated()
    .id('createdelightcore:mixing/flowing_mango_tea');
  brewingAndPouring(
    e,
    'farmersrespite:black_tea',
    ['fruitsdelight:mango', 'fruitsdelight:mango'],
    'fruitsdelight:mango_tea',
    'fruitsdelight:mango_tea'
  );
  e.recipes.create
    .mixing(Fluid.of('fruitsdelight:mangosteen_tea', 500), [
      Fluid.of('farmersrespite:green_tea', 500),
      'fruitsdelight:mangosteen',
    ])
    .heated()
    .id('createdelightcore:mixing/flowing_mangosteen_tea');
  brewingAndPouring(
    e,
    'farmersrespite:green_tea',
    ['fruitsdelight:mangosteen', 'fruitsdelight:mangosteen'],
    'fruitsdelight:mangosteen_tea',
    'fruitsdelight:mangosteen_tea'
  );
  e.recipes.create
    .mixing(Fluid.of('fruitsdelight:lychee_cherry_tea', 1000), [
      Fluid.of('farmersrespite:green_tea', 1000),
      'trailandtales_delight:dried_cherry_petal',
      'fruitsdelight:lychee',
    ])
    .heated()
    .id('createdelightcore:mixing/flowing_lychee_cherry_tea');
  brewingAndPouring(
    e,
    'farmersrespite:green_tea',
    ['fruitsdelight:lychee', 'trailandtales_delight:dried_cherry_petal'],
    'fruitsdelight:lychee_cherry_tea',
    'fruitsdelight:lychee_cherry_tea'
  );
  e.recipes.create
    .mixing(Fluid.of('fruitsdelight:hawberry_tea', 500), [
      Fluid.of('farmersrespite:yellow_tea', 500),
      'fruitsdelight:hawberry',
    ])
    .heated()
    .id('createdelightcore:mixing/flowing_hawberry_tea');
  brewingAndPouring(
    e,
    'farmersrespite:yellow_tea',
    ['fruitsdelight:hawberry', 'fruitsdelight:hawberry'],
    'fruitsdelight:hawberry_tea',
    'fruitsdelight:hawberry_tea'
  );
  e.recipes.create
    .haunting('farmersrespite:yellow_tea_leaves', 'farmersrespite:green_tea_leaves')
    .id('createdelightcore:haunting/yellow_tea_leaves');
  e.recipes.create
    .haunting('farmersrespite:black_tea_leaves', 'farmersrespite:yellow_tea_leaves')
    .id('createdelightcore:haunting/black_tea_leaves');
  e.recipes.farmersdelight
    .cooking(
      'meals',
      [
        'minecraft:cooked_cod',
        'farmersrespite:black_tea_leaves',
        'farmersdelight:cabbage',
        'createdelightcore:empty_riceball',
      ],
      'farmersrespite:black_cod',
      0.5,
      200,
      'minecraft:bowl'
    )
    .id('createdelightcore:black_cod');
});
