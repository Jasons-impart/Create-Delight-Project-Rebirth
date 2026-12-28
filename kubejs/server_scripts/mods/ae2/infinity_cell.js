(() => {
  if (global.hasAllMods(['ae2', 'createdelightcore', 'extendedae', 'create'])) {
    ServerEvents.recipes((event) => {
      const { create } = event.recipes;
      const id = (path) => `createdelightcore:ae2/infinity_cell/${path}`;
      const cellComponent = 'ae2:cell_component_256k';
      const incompleteInfinityCell = 'createdelightcore:incomplete_infinity_cell';

      global.INFINITE_SOURCE_FLUIDS.forEach((fluid) => {
        if (!global.fluidExists(fluid)) {
          return;
        }

        const cellId = fluid.replace(':', '_');

        create
          .sequenced_assembly(`createdelightcore:${cellId}_cell`, cellComponent, [
            create.filling(incompleteInfinityCell, [incompleteInfinityCell, Fluid.of(fluid, 1000)]),
          ])
          .loops(4096)
          .transitionalItem(incompleteInfinityCell)
          .id(id(cellId));
      });
    });
  }

  if (
    global.hasAllMods([
      'ae2',
      'createdelightcore',
      'extendedae',
      'create',
      'createcobblestone',
      'createaddition',
      'megacells',
    ])
  ) {
    ServerEvents.recipes((event) => {
      const { create } = event.recipes;
      const id = (path) => `createdelightcore:ae2/infinity_cell/${path}`;

      remove_recipes_id(event, ['extendedae:cobblestone_cell', 'extendedae:water_cell']);

      create
        .mechanical_crafting(
          'extendedae:infinity_cobblestone_cell',
          ['AAAAA', 'BCDCB', 'MEFGM', 'BHIHB', 'AAAAA'],
          {
            A: 'createdelightcore:space_casing',
            B: 'createcobblestone:mechanical_generator',
            M: 'createaddition:electric_motor',
            C: 'ae2:singularity',
            D: 'ae2:interface',
            E: 'createdelightcore:minecraft_water_cell',
            F: 'ae2:annihilation_plane',
            G: 'createdelightcore:minecraft_lava_cell',
            H: 'ae2:spatial_cell_component_128',
            I: 'megacells:bulk_cell_component',
          }
        )
        .id(id('mechanical_crafting/infinity_cobblestone_cell'));
    });
  }
})();
