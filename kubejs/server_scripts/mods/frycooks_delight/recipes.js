if (global.hasMod('frycooks_delight')) {
  ServerEvents.recipes((event) => {
    const { create, kubejs } = event.recipes;
    const id = (path) => 'createdelightcore:frycooks_delight/' + path;

    remove_recipes_type(event, ['frycooks_delight:frying']);
    remove_recipes_id(event, [
      'frycooks_delight:cooking/canola_oil',
      'frycooks_delight:canola_crate',
      'frycooks_delight:canola',
      'frycooks_delight:lard',
      'frycooks_delight:lard_block',
    ]);

    kubejs
      .shapeless('frycooks_delight:canola_crate', ['9x frycooks_delight:canola'])
      .id(id('crafting/canola_crate'));
    kubejs
      .shapeless('9x frycooks_delight:canola', 'frycooks_delight:canola_crate')
      .id(id('crafting/canola'));

    if (global.hasAllMods(['create', 'createdieselgenerators'])) {
      create
        .compacting(
          Fluid.of('createdieselgenerators:plant_oil', 500),
          '2x frycooks_delight:canola_seeds'
        )
        .id(id('compacting/plant_oil_from_canola_seeds'));

      create
        .filling('frycooks_delight:canola_oil', [
          'minecraft:glass_bottle',
          Fluid.of('createdieselgenerators:plant_oil', 250),
        ])
        .id(id('filling/canola_oil'));
      create
        .emptying(
          ['minecraft:glass_bottle', Fluid.of('createdieselgenerators:plant_oil', 250)],
          'frycooks_delight:canola_oil'
        )
        .id(id('emptying/canola_oil'));
    }

    if (global.hasAllMods(['ratatouille', 'createaddition'])) {
      event.recipes.ratatouille
        .threshing(
          [
            '2x frycooks_delight:canola_seeds',
            CreateItem.of(Item.of('2x frycooks_delight:canola_seeds'), 0.5),
            'createaddition:biomass',
          ],
          'frycooks_delight:canola'
        )
        .processingTime(200)
        .id(id('threshing/canola'));
    }

    if (global.hasAllMods(['create', 'bakeries'])) {
      create
        .mixing('createdelightcore:unfried_potato', [
          'minecraft:potato',
          'bakeries:flour',
          Fluid.of('minecraft:water', 50),
        ])
        .id(id('mixing/unfried_potato'));
    }

    if (global.hasAllMods(['create', 'bakeries', 'butchercraft'])) {
      create
        .mixing('createdelightcore:unfried_chicken_leg', [
          'butchercraft:chicken_leg',
          'bakeries:flour',
          Fluid.of('minecraft:water', 50),
        ])
        .id(id('mixing/unfried_chicken_leg'));
    }
  });
}
