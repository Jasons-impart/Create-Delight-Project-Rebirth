// priority: 900
// 由 CDR main 自动提取的增量（Supplementaries）。每条配方都做存在性守卫，缺物品时静默跳过。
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
    ['supplementaries:antique_ink', 'minecraft:glass_bottle', 'create_dragons_plus:black_dye'],
    () => {
      e.recipes.create.sequenced_assembly('supplementaries:antique_ink', 'minecraft:glass_bottle', [
        cd_step_filling(iner_1, iner_1, 'create_dragons_plus:black_dye', 1000),
        cd_step_deploying(iner_1, iner_1, '#minecraft:planks'),
      ]);
    }
  );

  run(['supplementaries:lumisene_bucket'], () => {
    e.recipes.kubejs.shapeless('4x supplementaries:lumisene_bottle', [
      '4x minecraft:glass_bottle',
      'supplementaries:lumisene_bucket',
    ]);
  });
  run(['supplementaries:bomb_blue', 'supplementaries:lumisene', 'minecraft:string'], () => {
    e.recipes.create.sequenced_assembly('supplementaries:bomb_blue', iner_2, [
      cd_step_filling(iner_2, iner_2, 'supplementaries:lumisene', 100),
      cd_step_deploying(iner_2, iner_2, 'minecraft:string'),
    ]);
  });

  run(
    ['supplementaries:lumisene', 'minecraft:fire_charge', 'createdieselgenerators:plant_oil'],
    () => {
      e.recipes.create
        .mixing(Fluid.of('supplementaries:lumisene', 300), [
          'minecraft:fire_charge',
          Fluid.of('createdieselgenerators:plant_oil', 100),
        ])
        .id('createdelightcore:mixing/lumisene_4');
    }
  );
  run(
    ['supplementaries:lumisene', 'minecraft:fire_charge', 'createdieselgenerators:ethanol'],
    () => {
      e.recipes.create
        .mixing(Fluid.of('supplementaries:lumisene', 300), [
          'minecraft:fire_charge',
          Fluid.of('createdieselgenerators:ethanol', 100),
        ])
        .id('createdelightcore:mixing/lumisene_5');
    }
  );
  run(['supplementaries:pancake', 'createdelightcore:cake_batter'], () => {
    e.recipes.create
      .compacting('supplementaries:pancake', Fluid.of('createdelightcore:cake_batter', 250))
      .heated()
      .id('createdelightcore:compacting/pancake');
  });
  run(['createdelightcore:cake_batter_bucket'], () => {
    e.recipes.farmersdelight
      .cooking('createdelightcore:cake_batter_bucket', '4x supplementaries:pancake', 1.0, 100)
      .id('createdelightcore:cooking/pancake');
  });
});
