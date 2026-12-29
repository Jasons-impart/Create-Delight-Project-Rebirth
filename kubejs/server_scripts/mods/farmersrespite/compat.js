if (global.hasMod('farmersrespite')) {
  ServerEvents.recipes((event) => {
    const id = (path) => `createdelightcore:farmersrespite/${path}`;

    remove_recipes_id(event, [
      'fruitsdelight:cooking/peach_tea',
      'fruitsdelight:cooking/mango_tea',
      'fruitsdelight:cooking/mangosteen_tea',
      'fruitsdelight:cooking/lychee_cherry_tea',
      'fruitsdelight:cooking/hawberry_tea',
    ]);

    if (global.hasAllMods(['farmersrespite', 'create', 'fruitsdelight'])) {
      event.recipes.create
        .mixing(Fluid.of('fruitsdelight:peach_tea', 500), [
          Fluid.of('farmersrespite:yellow_tea', 500),
          'fruitsdelight:peach',
        ])
        .heated()
        .id(id('mixing/flowing_peach_tea'));
      brewingAndPouring(
        event,
        'farmersrespite:yellow_tea',
        ['fruitsdelight:peach', 'fruitsdelight:peach'],
        'fruitsdelight:peach_tea',
        'fruitsdelight:peach_tea'
      );

      event.recipes.create
        .mixing(Fluid.of('fruitsdelight:mango_tea', 500), [
          Fluid.of('farmersrespite:black_tea', 500),
          'fruitsdelight:mango',
        ])
        .heated()
        .id(id('mixing/flowing_mango_tea'));
      brewingAndPouring(
        event,
        'farmersrespite:black_tea',
        ['fruitsdelight:mango', 'fruitsdelight:mango'],
        'fruitsdelight:mango_tea',
        'fruitsdelight:mango_tea'
      );

      event.recipes.create
        .mixing(Fluid.of('fruitsdelight:mangosteen_tea', 500), [
          Fluid.of('farmersrespite:green_tea', 500),
          'fruitsdelight:mangosteen',
        ])
        .heated()
        .id(id('mixing/flowing_mangosteen_tea'));
      brewingAndPouring(
        event,
        'farmersrespite:green_tea',
        ['fruitsdelight:mangosteen', 'fruitsdelight:mangosteen'],
        'fruitsdelight:mangosteen_tea',
        'fruitsdelight:mangosteen_tea'
      );

      if (global.hasMod('trailandtales_delight')) {
        event.recipes.create
          .mixing(Fluid.of('fruitsdelight:lychee_cherry_tea', 1000), [
            Fluid.of('farmersrespite:green_tea', 1000),
            'trailandtales_delight:dried_cherry_petal',
            Ingredient.of('#c:foods/fruits/lychee'),
          ])
          .heated()
          .id(id('mixing/flowing_lychee_cherry_tea'));
        brewingAndPouring(
          event,
          'farmersrespite:green_tea',
          [Ingredient.of('#c:foods/fruits/lychee'), 'trailandtales_delight:dried_cherry_petal'],
          'fruitsdelight:lychee_cherry_tea',
          'fruitsdelight:lychee_cherry_tea'
        );
      }

      event.recipes.create
        .mixing(Fluid.of('fruitsdelight:hawberry_tea', 500), [
          Fluid.of('farmersrespite:yellow_tea', 500),
          'fruitsdelight:hawberry',
        ])
        .heated()
        .id(id('mixing/flowing_hawberry_tea'));
      brewingAndPouring(
        event,
        'farmersrespite:yellow_tea',
        ['fruitsdelight:hawberry', 'fruitsdelight:hawberry'],
        'fruitsdelight:hawberry_tea',
        'fruitsdelight:hawberry_tea'
      );
    }

    if (global.hasAllMods(['farmersrespite', 'create'])) {
      event.recipes.create
        .haunting('farmersrespite:yellow_tea_leaves', 'farmersrespite:green_tea_leaves')
        .id(id('haunting/yellow_tea_leaves'));
      event.recipes.create
        .haunting('farmersrespite:black_tea_leaves', 'farmersrespite:yellow_tea_leaves')
        .id(id('haunting/black_tea_leaves'));
    }

    if (global.hasAllMods(['farmersrespite', 'farmersdelight'])) {
      event.recipes.farmersdelight
        .cooking(
          'meals',
          [
            Ingredient.of('#c:foods/cooked_cod'),
            'farmersrespite:black_tea_leaves',
            Ingredient.of('#c:crops/cabbage'),
            'createdelightcore:empty_riceball',
          ],
          'farmersrespite:black_cod',
          0.5,
          200,
          'minecraft:bowl'
        )
        .id(id('cooking/black_cod'));
    }
  });
}
