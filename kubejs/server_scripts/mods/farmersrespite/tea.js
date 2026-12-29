if (global.hasMod('farmersrespite')) {
  ServerEvents.recipes((event) => {
    const id = (path) => `createdelightcore:farmersrespite/${path}`;

    remove_recipes_id(event, [
      'create_central_kitchen:emptying/apple_cider',
      'create_central_kitchen:filling/apple_cider',
      'minecraft:red_dye',
      'farmersrespite:red_dye_from_coffee_berries',
      'farmersrespite:brewing/gamblers_tea',
    ]);

    if (global.hasAllMods(['farmersrespite', 'create'])) {
      [
        ['farmersrespite:green_tea_leaves', 'farmersrespite:green_tea'],
        ['farmersrespite:yellow_tea_leaves', 'farmersrespite:yellow_tea'],
        ['farmersrespite:black_tea_leaves', 'farmersrespite:black_tea'],
        ['farmersrespite:rose_hips', 'farmersrespite:rose_hip_tea'],
      ].forEach(([input, output]) => {
        const path = output.split(':')[1];
        event.recipes.create
          .mixing(Fluid.of(output, 500), [Fluid.water(500), input])
          .heated()
          .id(id(`mixing/${path}`));
      });

      event.recipes.create
        .mixing(Fluid.of('farmersrespite:purulent_tea', 1000), [
          Fluid.water(1000),
          'minecraft:fermented_spider_eye',
          'minecraft:nether_wart',
        ])
        .heated()
        .id(id('mixing/purulent_tea'));

      event.recipes.create
        .mixing(Fluid.of('farmersrespite:dandelion_tea', 500), [
          Fluid.water(500),
          'minecraft:dandelion',
        ])
        .heated()
        .id(id('mixing/dandelion_tea'));
    }

    if (global.hasAllMods(['farmersrespite', 'create', 'createcafe'])) {
      event.recipes.create
        .mixing(Fluid.of('farmersrespite:gamblers_tea', 1000), [
          Fluid.water(1000),
          'minecraft:glow_berries',
          'createcafe:coffee_fruit',
        ])
        .heated()
        .id(id('mixing/gamblers_tea'));

      farmersRespiteBrewing(
        event,
        'minecraft:water',
        ['minecraft:glow_berries', 'createcafe:coffee_fruit'],
        'farmersrespite:gamblers_tea',
        1000,
        200,
        0.35,
        'brewing/gamblers_tea_from_water'
      );
    }

    brewingAndPouring(
      event,
      'minecraft:water',
      ['minecraft:dandelion', 'minecraft:dandelion'],
      'farmersrespite:dandelion_tea',
      'farmersrespite:dandelion_tea',
      1000,
      200,
      0.35
    );
  });
}
