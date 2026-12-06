// priority: 900
// 由 CDR main 自动提取的增量（Create Staff & Addition）。每条配方都做存在性守卫，缺物品时静默跳过。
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
      'create_sa:hydraulic_engine',
      'create:precision_mechanism',
      'createmetallurgy:molten_copper',
      'create:fluid_pipe',
    ],
    () => {
      e.recipes.create.sequenced_assembly(
        'create_sa:hydraulic_engine',
        'create:precision_mechanism',
        [
          e.recipes.create.filling(iner_1, [
            iner_1,
            Fluid.of('createmetallurgy:molten_copper', 450),
          ]),
          cd_step_deploying(iner_1, iner_1, 'create:fluid_pipe'),
          e.recipes.create.filling(iner_1, [iner_1, Fluid.water(250)]),
        ]
      );
    }
  );
  run(
    [
      'create_sa:incomplete_hydraulic_engine',
      'create_sa:hydraulic_engine',
      'create:copper_sheet',
      'create:cogwheel',
      'create:large_cogwheel',
    ],
    () => {
      {
        let iner_1 = 'create_sa:incomplete_hydraulic_engine';
        e.recipes.create
          .sequenced_assembly('create_sa:hydraulic_engine', 'create:copper_sheet', [
            cd_step_deploying(iner_1, iner_1, 'create:cogwheel'),
            cd_step_deploying(iner_1, iner_1, 'create:large_cogwheel'),
            cd_step_deploying(iner_1, iner_1, '#c:spring/below_500'),
            e.recipes.create.filling(iner_1, [iner_1, Fluid.water(100)]),
          ])
          .loops(3)
          .transitionalItem(iner_1)
          .id('createdelightcore:hydraulic_engine_recipe_2');
      }
    }
  );
  run(
    ['create_sa:heat_engine', 'create_sa:hydraulic_engine', 'createdelightcore:molten_andesite'],
    () => {
      e.recipes.create.sequenced_assembly('create_sa:heat_engine', 'create_sa:hydraulic_engine', [
        e.recipes.create.filling(iner_2, [
          iner_2,
          Fluid.of('createdelightcore:molten_andesite', 450),
        ]),
        cd_step_deploying(iner_2, iner_2, '#c:spring/between_500_2_1000'),
        cd_step_deploying(iner_2, iner_2, '#c:nuggets/tungsten'),
      ]);
    }
  );
  run(
    [
      'create_sa:steam_engine',
      'create_sa:heat_engine',
      'createmetallurgy:molten_brass',
      'create:electron_tube',
      'create:propeller',
    ],
    () => {
      e.recipes.create.sequenced_assembly('create_sa:steam_engine', 'create_sa:heat_engine', [
        cd_step_filling(iner_3, iner_3, 'createmetallurgy:molten_brass', 450),
        cd_step_deploying(iner_3, iner_3, 'create:electron_tube'),
        cd_step_deploying(iner_3, iner_3, 'create:propeller'),
      ]);
    }
  );
  run(
    [
      'create_sa:brass_jetpack_chestplate',
      'create:brass_sheet',
      'create_sa:copper_jetpack_chestplate',
      'create_sa:steam_engine',
      'create_sa:andesite_jetpack_chestplate',
    ],
    () => {
      // e.recipes.create.mechanical_crafting(
      //     "create_sa:brass_jetpack_chestplate", [
      //     "ABA",
      //     "ACA",
      //     "ADA"
      // ], {
      //     A: "create:brass_sheet",
      //     B: "create_sa:copper_jetpack_chestplate",
      //     C: "create_sa:steam_engine",
      //     D: "create_sa:andesite_jetpack_chestplate"
      // }
      // ).id("createdelight_sa:brass_jetpack_recipe");
    }
  );
  run(
    [
      'create_sa:brass_exoskeleton_chestplate',
      'create:brass_sheet',
      'create_sa:copper_exoskeleton_chestplate',
      'create_sa:steam_engine',
      'create_sa:andesite_exoskeleton_chestplate',
    ],
    () => {
      // e.recipes.create.mechanical_crafting(
      //     "create_sa:brass_exoskeleton_chestplate", [
      //     "ABA",
      //     "ACA",
      //     "ADA"
      // ], {
      //     A: "create:brass_sheet",
      //     B: "create_sa:copper_exoskeleton_chestplate",
      //     C: "create_sa:steam_engine",
      //     D: "create_sa:andesite_exoskeleton_chestplate"
      // }
      // ).id("createdelight_sa:brass_exoskeleton_recipe");
    }
  );
  run(
    [
      'create_sa:andesite_exoskeleton_chestplate',
      'create:andesite_alloy',
      'create:shaft',
      'create:belt_connector',
      'create_sa:heat_engine',
    ],
    () => {
      e.recipes.create
        .mechanical_crafting(
          'create_sa:andesite_exoskeleton_chestplate',
          ['ABCBA', 'AADAA', 'FEAEF'],
          {
            A: 'create:andesite_alloy',
            B: 'create:shaft',
            C: 'create:belt_connector',
            D: 'create_sa:heat_engine',
            E: '#c:ingots/zinc',
            F: '#c:stone',
          }
        )
        .id('createdelight_sa:mechanical_crafting/andesite_exoskeleton_recipe');
    }
  );
});

ServerEvents.tags('item', (e) => {
  const add = (tag, ids) => {
    const ok = ids.filter((id) => !id.includes(':') || global.cdrHasItem(id));
    if (!ok.length) return;
    try {
      e.add(tag, ok);
    } catch (err) {
      console.warn('[CDR标签跳过] ' + err);
    }
  };
  add('create:upright_on_belt', [
    'create_sa:brass_exoskeleton_chestplate',
    'create_sa:andesite_exoskeleton_chestplate',
    'create_sa:copper_exoskeleton_chestplate',
    'create_sa:creative_filling_tank',
    'create_sa:small_filling_tank',
    'create_sa:medium_filling_tank',
    'create_sa:large_filling_tank',
    'create_sa:small_fueling_tank',
    'create_sa:medium_fueling_tank',
    'create_sa:large_fueling_tank',
    'create_sa:brass_jetpack_chestplate',
    'create_sa:andesite_jetpack_chestplate',
    'create_sa:copper_jetpack_chestplate',
  ]);
  add('craete_sa:fuel_fluid', ['createdelightcore:fuel_mixtures']);
});
