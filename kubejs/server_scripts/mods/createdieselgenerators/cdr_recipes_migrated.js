// priority: 900
// 由 CDR main 自动提取的增量（Create Diesel Generators）。每条配方都做存在性守卫，缺物品时静默跳过。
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
      'createdieselgenerators:diesel_engine',
      'minecraft:polished_blackstone_slab',
      'createdieselgenerators:engine_piston',
      'create:shaft',
    ],
    () => {
      e.recipes.create.sequenced_assembly(
        'createdieselgenerators:diesel_engine',
        'minecraft:polished_blackstone_slab',
        [
          cd_step_deploying(iner, iner, '#c:storage_blocks/bronze'),
          cd_step_deploying(iner, iner, 'createdieselgenerators:engine_piston'),
          cd_step_deploying(iner, iner, 'createdieselgenerators:engine_piston'),
          cd_step_deploying(iner, iner, 'create:shaft'),
        ]
      );
    }
  );
  run(
    ['createdieselgenerators:large_diesel_engine', 'createdieselgenerators:diesel_engine'],
    () => {
      e.recipes.create.sequenced_assembly(
        'createdieselgenerators:large_diesel_engine',
        'createdieselgenerators:diesel_engine',
        [cd_step_deploying(iner2, iner2, '#c:plates/bronze'), cd_step_pressing(iner2, iner2)]
      );
    }
  );
  run(['createdieselgenerators:huge_diesel_engine', 'create:steam_engine'], () => {
    e.recipes.create.sequenced_assembly(
      'createdieselgenerators:huge_diesel_engine',
      '#c:storage_blocks/bronze',
      [
        e.recipes.vintageimprovements.turning(iner3, iner3),
        cd_step_deploying(iner3, iner3, 'create:steam_engine'),
        cd_step_deploying(iner3, iner3, '#c:plates/steel'),
        cd_step_deploying(iner3, iner3, 'create:steam_engine'),
        cd_step_deploying(iner3, iner3, '#c:plates/steel'),
        cd_step_pressing(iner3, iner3),
      ]
    );
  });
  run(
    [
      'createdieselgenerators:plant_oil',
      'frycooks_delight:canola_seeds',
      'youkaishomecoming:soybean',
    ],
    () => {
      e.recipes.create
        .compacting(
          Fluid.of('createdieselgenerators:plant_oil', 100),
          Ingredient.of('#c:seeds').subtract([
            'frycooks_delight:canola_seeds',
            'youkaishomecoming:soybean',
          ])
        )
        .id('createdelightcore:compacting/plant_oil');
    }
  );
  run(['create:iron_sheet', 'createdieselgenerators:sheet_metal_panel'], () => {
    {
      let iner = 'create:iron_sheet';
      e.recipes.create
        .sequenced_assembly('createdieselgenerators:sheet_metal_panel', iner, [
          e.recipes.vintageimprovements.hammering(iner, iner),
        ])
        .loops(1)
        .transitionalItem(iner)
        .id('createdelightcore:crafting/sheet_metal_panel');
    }
  });
});
