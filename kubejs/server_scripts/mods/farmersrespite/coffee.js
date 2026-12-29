if (global.hasMod('farmersrespite')) {
  ServerEvents.recipes((event) => {
    const id = (path) => `createdelightcore:farmersrespite/${path}`;

    remove_recipes_id(event, [
      'farmersrespite:brewing/coffee',
      'farmersrespite:brewing/coffee_with_milk',
      'farmersrespite:brewing/coffee_with_sugar',
      'create:filling/coffee',
      'create:filling/coffee_with_milk',
      'create:filling/coffee_with_sugar',
      'create:mixing/coffee',
      'create:milling/wild_coffee_bush',
      'farmersrespite:coffee_beans_sack_from_coffee_beans',
      'farmersrespite:coffee_beans_from_coffee_beans_sack',
      'create_central_kitchen:mixing/coffee',
      'create_central_kitchen:filling/coffee',
    ]);

    if (global.hasAllMods(['create', 'createcafe'])) {
      event.recipes.create
        .mixing(Fluid.of('createdelightcore:americano_fluid', 1000), [
          'createcafe:coffee_grounds',
          Fluid.of('minecraft:water', 1000),
        ])
        .heated()
        .id(id('mixing/coffee/coffee_mixing'));
    }

    if (global.hasAllMods(['create', 'createcafe', 'createdelightcore'])) {
      event.recipes.kubejs
        .shapeless('farmersrespite:coffee_beans_sack', ['9x createcafe:roasted_coffee_beans'])
        .id(id('crafting/coffee_beans_sack'));

      event.recipes.kubejs
        .shapeless('9x createcafe:roasted_coffee_beans', ['farmersrespite:coffee_beans_sack'])
        .id(id('crafting/roasted_coffee_beans_from_sack'));
    }

    if (global.hasMod('createcafe')) {
      event.recipes.minecraft
        .blasting(Item.of('createcafe:roasted_coffee_beans'), 'createcafe:coffee_beans', 0.7, 100)
        .id(id('blasting/roasted_coffee_beans'));
      event.recipes.minecraft
        .smelting(Item.of('createcafe:roasted_coffee_beans'), 'createcafe:coffee_beans', 0.7, 200)
        .id(id('smelting/roasted_coffee_beans'));
    }

    if (global.hasAllMods(['createcafe', 'ratatouille'])) {
      event.recipes.ratatouille
        .baking('createcafe:roasted_coffee_beans', 'createcafe:coffee_beans')
        .processingTime(200)
        .id(id('baking/roasted_coffee_beans'));
    }
  });
}
