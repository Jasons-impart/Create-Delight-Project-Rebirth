if (global.hasAllMods(['farmersrespite', 'youkaishomecoming'])) {
  ServerEvents.recipes((event) => {
    const id = (path) => `createdelightcore:farmersrespite/tea/${path}`;

    const teaTypes = [
      ['green', 'green'],
      ['oolong', 'yellow'],
      ['black', 'black'],
    ];

    teaTypes.forEach(([youkaiType, frType]) => {
      event.replaceInput(
        {},
        `youkaishomecoming:${youkaiType}_tea_leaves`,
        Ingredient.of(`#c:tea_leaves/${youkaiType}`)
      );
      event.replaceOutput(
        {},
        `youkaishomecoming:${youkaiType}_tea_leaves`,
        `farmersrespite:${frType}_tea_leaves`
      );
    });

    remove_recipes_output(event, ['farmersrespite:wild_tea_bush']);
    remove_recipes_id(event, ['youkaishomecoming:green_tea_leaves_from_tea_leaves_steaming']);

    event
      .custom({
        type: 'youkaishomecoming:steaming',
        category: 'misc',
        cookingtime: 200,
        experience: 0.0,
        ingredient: { item: 'youkaishomecoming:tea_leaves' },
        result: { count: 1, id: 'farmersrespite:green_tea_leaves' },
      })
      .id(id('steaming/green_tea_leaves_from_tea_leaves'));

    event
      .custom({
        type: 'minecraft:campfire_cooking',
        category: 'food',
        cookingtime: 200,
        experience: 0.1,
        ingredient: { item: 'youkaishomecoming:white_tea_leaves' },
        result: { count: 1, id: 'farmersrespite:yellow_tea_leaves' },
      })
      .id(id('campfire_cooking/oolong_tea_leaves_from_white_tea_leaves'));

    event
      .custom({
        type: 'youkaishomecoming:simple_fermentation',
        ingredients: [{ item: 'youkaishomecoming:white_tea_leaves' }],
        inputFluid: {},
        outputFluid: {},
        results: [{ count: 1, id: 'farmersrespite:black_tea_leaves' }],
        time: 1800,
      })
      .id(id('simple_fermentation/black_tea_leaves'));

    if (global.hasMod('create')) {
      event.recipes.create
        .mixing('farmersrespite:green_tea_leaves', [
          'youkaishomecoming:tea_leaves',
          Fluid.water(100),
        ])
        .heated()
        .processingTime(200)
        .id(id('mixing/green_tea_leaves'));

      event
        .custom({
          type: 'minecraft:smoking',
          category: 'food',
          cookingtime: 200,
          experience: 0.1,
          ingredient: { item: 'youkaishomecoming:white_tea_leaves' },
          result: { count: 1, id: 'farmersrespite:yellow_tea_leaves' },
        })
        .id(id('smoking/oolong_tea_leaves'));
    }

    if (global.hasMod('createdieselgenerators')) {
      event.recipes.createdieselgenerators
        .basin_fermenting(
          ['farmersrespite:black_tea_leaves'],
          ['youkaishomecoming:white_tea_leaves']
        )
        .processingTime(1800)
        .id(id('basin_fermenting/black_tea_leaves'));
      event.recipes.createdieselgenerators
        .bulk_fermenting(
          ['farmersrespite:black_tea_leaves'],
          ['youkaishomecoming:white_tea_leaves']
        )
        .processingTime(900)
        .id(id('bulk_fermenting/black_tea_leaves'));
    }
  });
}
