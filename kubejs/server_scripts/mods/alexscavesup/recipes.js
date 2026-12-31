if (global.hasMod('alexscavesup')) {
  ServerEvents.recipes((event) => {
    const id = (path) => `createdelightcore:alexscavesup/general/${path}`;

    remove_recipes_id(event, [
      'alexscavesup:azure_neodymium_ingot',
      'alexscavesup:scarlet_neodymium_ingot',
      'alexscavesup:deep_sea_sushi_roll',
      'alexscavesup:cave_map',
    ]);

    if (global.hasMod('cavedelight')) {
      remove_recipes_id(event, ['cavedelight:trilocaris_roll']);
    }

    if (global.hasMod('create')) {
      event.recipes.create
        .crushing(
          [
            '3x alexscavesup:sea_glass_shards',
            CreateItem.of(Item.of('3x alexscavesup:sea_glass_shards'), 0.5),
          ],
          'alexscavesup:pearl'
        )
        .id(id('crushing/pearl'));

      event.recipes.create
        .mixing(Fluid.of('alexscavesup:acid', 1000), [
          '6x alexscavesup:sulfur_dust',
          Fluid.of('minecraft:water', 1000),
        ])
        .heated()
        .id(id('mixing/sulfuric_acid'));

      event.recipes.create
        .deploying([Item.of('3x create:electron_tube')], [
          'create:iron_sheet',
          'alexscavesup:notor_gizmo',
        ])
        .id(id('deploying/electron_tube_from_notor_gizmo'));
    }

    if (global.hasMod('vintageimprovements')) {
      event.recipes.vintageimprovements
        .centrifugation(['minecraft:mud', 'alexscavesup:sea_glass_shards'], 'alexscavesup:muck')
        .id(id('centrifugation/muck'));
    }
  });
}
