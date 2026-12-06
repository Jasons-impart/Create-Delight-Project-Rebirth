// priority: 900
// 由 CDR main 自动提取的增量（Create Metallurgy）。每条配方都做存在性守卫，缺物品时静默跳过。
ServerEvents.recipes((event) => {
  const e = event;
  const run = (ids, fn) => {
    if (!ids.every((id) => !id.includes(':') || global.cdrHasItem(id))) return;
    try {
      fn();
    } catch (err) {
      console.warn('[CDR增量跳过] ' + err);
    }
  };
  run(
    [
      'createmetallurgy:molten_bronze',
      'createmetallurgy:molten_tin',
      'createmetallurgy:molten_copper',
    ],
    () => {
      e.recipes.create
        .mixing(
          Fluid.of('createmetallurgy:molten_bronze', 40),
          [
            Fluid.of('createmetallurgy:molten_tin', 10),
            Fluid.of('createmetallurgy:molten_copper', 30),
          ]).processingTime(150).heatRequirement('heated')
        .id('createdelightcore:mixing/alloying_bronze');
    }
  );
  run(
    [
      'createmetallurgy:molten_electrum',
      'createmetallurgy:molten_silver',
      'createmetallurgy:molten_gold',
    ],
    () => {
      e.recipes.create
        .mixing(
          Fluid.of('createmetallurgy:molten_electrum', 30),
          [
            Fluid.of('createmetallurgy:molten_silver', 15),
            Fluid.of('createmetallurgy:molten_gold', 15),
          ]).processingTime(100).heatRequirement('heated')
        .id('createdelightcore:mixing/molten_electrum');
    }
  );
  run(
    [
      'createmetallurgy:molten_brass',
      'createmetallurgy:molten_copper',
      'createmetallurgy:molten_zinc',
    ],
    () => {
      e.recipes.create
        .mixing(
          Fluid.of('createmetallurgy:molten_brass', 30),
          [
            Fluid.of('createmetallurgy:molten_copper', 15),
            Fluid.of('createmetallurgy:molten_zinc', 15),
          ]).processingTime(150).heatRequirement('heated')
        .id('createdelightcore:mixing/alloying_brass');
    }
  );
  run(
    ['createdelightcore:molten_andesite', 'minecraft:andesite', 'createmetallurgy:molten_iron'],
    () => {
      e.recipes.create
        .mixing(
          Fluid.of('createdelightcore:molten_andesite', 270),
          ['minecraft:andesite', Fluid.of('createmetallurgy:molten_iron', 20)]).processingTime(50).heatRequirement('heated')
        .id('createdelightcore:mixing/andesite_alloyed_from_iron');
    }
  );
  run(
    ['createdelightcore:molten_andesite', 'minecraft:andesite', 'createmetallurgy:molten_zinc'],
    () => {
      e.recipes.create
        .mixing(
          Fluid.of('createdelightcore:molten_andesite', 270),
          ['minecraft:andesite', Fluid.of('createmetallurgy:molten_zinc', 20)]).processingTime(50).heatRequirement('heated')
        .id('createdelightcore:mixing/andesite_alloyed_from_zinc');
    }
  );
  run(['createdelightcore:steel_sheet', 'createmetallurgy:steel_ingot'], () => {
    e.recipes.create
      .pressing('createdelightcore:steel_sheet', 'createmetallurgy:steel_ingot')
      .id('createdelightcore:pressing/steel_ingot');
  });
  run(['createmetallurgy:tungsten_sheet', 'createmetallurgy:tungsten_ingot'], () => {
    e.recipes.create
      .pressing('createmetallurgy:tungsten_sheet', 'createmetallurgy:tungsten_ingot')
      .id('createdelightcore:pressing/tungsten_sheet');
  });
  run(
    [
      'createdelightcore:steel_sheet',
      'createmetallurgy:molten_steel',
      'createmetallurgy:graphite_plate_mold',
    ],
    () => {
      e.recipes.createmetallurgy
        .casting_in_table(
          'createdelightcore:steel_sheet',
          [Fluid.of('createmetallurgy:molten_steel', 90), 'createmetallurgy:graphite_plate_mold'],
          100,
          false
        )
        .id('createdelightcore:casting_in_table/steel/plate');
    }
  );
  run(['createmetallurgy:graphite', 'minecraft:clay_ball'], () => {
    e.recipes.vintageimprovements.pressurizing('createmetallurgy:graphite', [
      '#c:coal_coke',
      '#c:coal_coke',
      'minecraft:clay_ball',
    ]);
  });
  run(
    [
      'createmetallurgy:incomplete_industrial_crucible',
      'createadditionallogistics:multi_fluid_tank',
      'createadditionallogistics:horizontal_multi_fluid_tank',
      'createmetallurgy:industrial_crucible',
      'createmetallurgy:refractory_mortar',
    ],
    () => {
      {
        let iner = 'createmetallurgy:incomplete_industrial_crucible';
        let tank = Ingredient.of([
          'createadditionallogistics:multi_fluid_tank',
          'createadditionallogistics:horizontal_multi_fluid_tank',
        ]);

        e.recipes.create
          .sequenced_assembly('createmetallurgy:industrial_crucible', tank, [
            cd_step_pressing(iner, iner),
            cd_step_deploying(iner, iner, 'createmetallurgy:refractory_mortar'),
            cd_step_deploying(iner, iner, '#c:plates/obdurium'),
            e.recipes.createmetallurgy.grinding(iner, iner),
          ])
          .loops(1)
          .transitionalItem('createmetallurgy:incomplete_industrial_crucible')
          .id('createdelightcore:sequenced_assembly/industrial_crucible');
      }
    }
  );
});
