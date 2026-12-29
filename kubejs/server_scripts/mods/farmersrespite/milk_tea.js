if (global.hasAllMods(['farmersrespite', 'create', 'createcafe'])) {
  ServerEvents.recipes((event) => {
    const id = (path) => `createdelightcore:farmersrespite/${path}`;
    const ingredient = (value) => Ingredient.of(value);

    const milkTeaRecipes = [
      [ingredient('#c:foods/fruits/fig'), 'farmersrespite:green_tea', 'createcafe:fig_tea'],
      [ingredient('#c:fruits/grape'), 'farmersrespite:green_tea', 'createcafe:grape_tea'],
      [ingredient('#c:foods/blood_orange'), 'farmersrespite:green_tea', 'createcafe:blood_tea'],
      [
        ingredient('#c:foods/fruits/pineapple'),
        'farmersrespite:green_tea',
        'createcafe:pineapple_tea',
      ],
      [ingredient('#c:fruits/apple'), 'farmersrespite:green_tea', 'createcafe:apple_tea'],
      [ingredient('#c:foods/fruits/lemon'), 'farmersrespite:green_tea', 'createcafe:lemon_tea'],
      ['minecraft:melon_slice', 'farmersrespite:green_tea', 'createcafe:watermelon_tea'],
      [ingredient('#c:fruits/lime'), 'farmersrespite:green_tea', 'createcafe:lime_tea'],
      ['farmersdelight:pumpkin_slice', 'farmersrespite:yellow_tea', 'createcafe:pumpkin_tea'],
      [ingredient('#c:foods/fruits/kiwi'), 'farmersrespite:yellow_tea', 'createcafe:kiwi_tea'],
      [ingredient('#c:foods/fruits/orange'), 'farmersrespite:yellow_tea', 'createcafe:orange_tea'],
      [
        ingredient('#c:foods/fruits/persimmon'),
        'farmersrespite:yellow_tea',
        'createcafe:persimmon_tea',
      ],
      [ingredient('#c:foods/fruits/lychee'), 'farmersrespite:yellow_tea', 'createcafe:lychee_tea'],
      ['fruitsdelight:durian', 'farmersrespite:yellow_tea', 'createcafe:durian_tea'],
      ['neapolitan:dried_vanilla_pods', 'farmersrespite:black_tea', 'createcafe:vanilla_tea'],
      [
        ingredient('#culturaldelights:avocados'),
        'farmersrespite:black_tea',
        'createcafe:avocado_tea',
      ],
      [ingredient('#c:foods/fruits/mango'), 'farmersrespite:black_tea', 'createcafe:mango_tea'],
      [ingredient('#c:foods/fruits/peach'), 'farmersrespite:black_tea', 'createcafe:peach_tea'],
      [
        ingredient('#c:foods/fruits/blueberry'),
        'farmersrespite:black_tea',
        'createcafe:blueberry_tea',
      ],
      ['minecraft:sweet_berries', 'farmersrespite:black_tea', 'createcafe:sweetberry_tea'],
      [ingredient('#c:foods/banana'), 'farmersrespite:black_tea', 'createcafe:banana_tea'],
      ['vinery:cherry', 'farmersrespite:black_tea', 'createcafe:cherry_tea'],
      ['createcafe:oreo_crushed', 'farmersrespite:black_tea', 'createcafe:oreo_tea'],
      [ingredient('#c:foods/strawberry'), 'farmersrespite:black_tea', 'createcafe:strawberry_tea'],
      [
        ingredient('#c:fruits/pomegranate'),
        'farmersrespite:black_tea',
        'createcafe:pomegranate_tea',
      ],
      ['crabbersdelight:coconut', 'farmersrespite:black_tea', 'createcafe:coconut_tea'],
    ];

    const removalIds = [
      'createcafe:mixing/vanilla_tea_mixing2',
      'createcafe:mixing/avocado_tea_mixing3',
    ];
    milkTeaRecipes.forEach((recipe) => {
      removalIds.push(`createcafe:mixing/${recipe[2].split(':')[1]}_mixing`);
    });
    remove_recipes_id(event, removalIds);

    milkTeaRecipes.forEach(([fruit, baseTea, outputFluid]) => {
      const path = outputFluid.split(':')[1];
      event.recipes.create
        .mixing(Fluid.of(outputFluid, 500), [
          fruit,
          'minecraft:sugar',
          fluid_tag_ingredient('c:milk', 200),
          Fluid.of(baseTea, 100),
        ])
        .heated()
        .id(id(`mixing/${path}_mixing`));
    });
  });
}
