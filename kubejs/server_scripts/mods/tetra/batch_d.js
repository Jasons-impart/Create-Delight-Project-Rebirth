(() => {
  if (
    global.hasAllMods([
      'tetra',
      'createdelightcore',
      'create',
      'createaddition',
      'create_new_age',
      'ae2',
    ])
  ) {
    ServerEvents.recipes((event) => {
      const { create, create_new_age } = event.recipes;
      const id = (path) => `createdelightcore:tetra/${path}`;
      const iner = 'createaddition:electrum_ingot';

      create
        .sequenced_assembly('createdelightcore:mine_ingot', iner, [
          create.deploying(iner, [iner, 'ae2:charged_certus_quartz_crystal']),
          create.deploying(iner, [iner, 'createdelightcore:bleak_electron_tube']),
          create.deploying(iner, [iner, 'createaddition:capacitor']),
          create_new_age.energising(iner, iner, 100000),
          create.filling(iner, [iner, Fluid.of('createdelightcore:sky_solution', 1000)]),
        ])
        .loops(1)
        .transitionalItem(iner)
        .id(id('sequenced_assembly/mine_ingot'));
    });
  }

  if (global.hasAllMods(['tetra', 'createdelightcore', 'create', 'createaddition', 'ae2'])) {
    ServerEvents.recipes((event) => {
      const { createaddition } = event.recipes;
      const id = (path) => `createdelightcore:createaddition/${path}`;

      event
        .shapeless('createaddition:superconducting_connector', [
          'ae2:singularity',
          'createaddition:large_connector',
          'createdelightcore:mine_ingot',
        ])
        .id(id('crafting/superconducting_connector'));

      createaddition
        .rolling('2x createaddition:superconducting_wire', 'createdelightcore:mine_ingot')
        .id(id('rolling/superconducting_wire'));

      event
        .shaped('createaddition:superconducting_spool', [' A ', 'ABA', ' A '], {
          A: 'createaddition:superconducting_wire',
          B: 'createaddition:spool',
        })
        .id(id('crafting/superconducting_spool'));
    });
  }

  if (global.hasAllMods(['createdelightcore', 'create_new_age'])) {
    ServerEvents.recipes((event) => {
      event.replaceInput(
        { id: 'create_new_age:mechanical_crafting/advanced_motor_extension' },
        'create_new_age:overcharged_iron_sheet',
        'createdelightcore:mine_ingot'
      );
    });
  }
})();
