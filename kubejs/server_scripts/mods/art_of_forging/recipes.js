if (
  global.hasAllMods([
    'art_of_forging',
    'tetra',
    'createdelightcore',
    'create',
    'createaddition',
    'create_new_age',
    'vintageimprovements',
    'create_dragons_plus',
    'farmersdelight',
    'createutilities',
    'netherexp',
    'alexscavesup',
    'mynethersdelight',
    'northstar',
    'megacells',
    'iceandfire',
  ])
) {
  ServerEvents.recipes((event) => {
    const { create, create_new_age, vintageimprovements } = event.recipes;
    const id = (path) => `createdelightcore:art_of_forging/${path}`;

    const scrollResult = (data) => ({
      id: 'tetra:scroll_rolled',
      count: 1,
      components: { 'tetra:scroll_data': data },
    });

    const scrollIngredient = (data) => Object.assign({ type: 'tetra:scroll' }, data);

    remove_recipes_id(event, [
      'tetra:murasama_scroll',
      'tetra:crucible_scroll',
      'tetra:katana_scroll',
      'tetra:thousand_cold_night_scroll',
      'art_of_forging:forged_steel_from_blasting_alloy',
      'art_of_forging:resonant_alloy',
      'art_of_forging:vobrivium_ingot',
      'art_of_forging:demonic_axe',
      'art_of_forging:demonic_blade',
      'art_of_forging:demonic_flail',
      'art_of_forging:endsteel_ingot',
      'art_of_forging:rending_scissor_purple',
      'art_of_forging:rending_scissor_red',
      'art_of_forging:rending_scissor_complete',
      'art_of_forging:mark_of_the_architect',
      'art_of_forging:enigmatic_construct',
      'art_of_forging:sigil_of_eden',
      'art_of_forging:life_fiber',
    ]);

    event.replaceInput(
      { mod: 'tetra' },
      'minecraft:writable_book',
      'createdelightcore:otherworld_note'
    );
    ['art_of_forging:forged_platform', 'art_of_forging:forged_pillar'].forEach((recipeId) => {
      if (!event.findRecipeIds(recipeId).isEmpty()) {
        event.replaceInput(
          { id: recipeId },
          'art_of_forging:forged_steel_ingot',
          'createdelightcore:forged_steel_sheet'
        );
      }
    });

    const katanaScrollData = {
      key: 'sword/katana/katana_blade',
      details: 'art_of_forging',
      intricate: false,
      material: 2,
      ribbon: 'dbff10',
      glyphs: [5, 10, 13, 2],
      schematics: ['tetra:sword/katana/katana_blade', 'tetra:sword/tsuba_guard'],
    };
    const murasamaScrollData = {
      key: 'sword/katana/murasama_blade',
      details: 'otherworldly',
      intricate: false,
      material: 2,
      ribbon: 'c52323',
      glyphs: [6, 7, 13, 15],
      schematics: ['tetra:sword/katana/murasama_blade'],
    };
    const dreadnoughtScrollData = {
      key: 'bow/stave/dreadnought_stave',
      details: 'art_of_forging',
      intricate: false,
      material: 1,
      ribbon: 'f3b31f',
      glyphs: [8, 1, 9, 5],
      schematics: ['tetra:bow/stave/dreadnought_stave', 'tetra:bow/stave/dreadnought_cross_stave'],
    };

    event
      .custom({
        type: 'minecraft:crafting_shaped',
        pattern: [' A ', 'BCB', ' D '],
        key: {
          A: { item: 'create:electron_tube' },
          B: { item: 'createaddition:capacitor' },
          C: scrollIngredient(katanaScrollData),
          D: { item: 'vintageimprovements:redstone_module' },
        },
        result: scrollResult(murasamaScrollData),
      })
      .id(id('crafting/murasama_scroll'));

    event
      .custom({
        type: 'minecraft:crafting_shaped',
        pattern: [' A ', 'BCB', ' D '],
        key: {
          A: { item: 'art_of_forging:dragon_soul' },
          B: { item: 'art_of_forging:forged_steel_ingot' },
          C: { item: 'createdelightcore:otherworld_note' },
          D: { item: 'minecraft:beacon' },
        },
        result: scrollResult({
          key: 'tetra/crucible_blade',
          details: 'art_of_forging',
          intricate: false,
          material: 2,
          ribbon: 'ff1e00',
          glyphs: [8, 7, 9, 2],
          schematics: ['tetra:sword/crucible_blade'],
        }),
      })
      .id(id('crafting/crucible_scroll'));

    event
      .custom({
        type: 'minecraft:crafting_shaped',
        pattern: [' A ', 'BCD', ' E '],
        key: {
          A: { tag: 'tetra:swords' },
          B: { tag: 'c:plates/iron' },
          C: { item: 'createdelightcore:otherworld_note' },
          D: { tag: 'c:rods/iron' },
          E: { tag: 'c:ingots/iron' },
        },
        result: scrollResult(katanaScrollData),
      })
      .id(id('crafting/katana_scroll'));

    event
      .custom({
        type: 'minecraft:crafting_shaped',
        pattern: [' A ', 'BCB', ' B '],
        key: {
          A: { item: 'createdelightcore:demonic_codex' },
          B: { item: 'art_of_forging:shards_of_malice' },
          C: scrollIngredient(murasamaScrollData),
        },
        result: scrollResult({
          key: 'sword/thousand_cold_nights',
          details: 'otherworldly',
          intricate: true,
          material: 2,
          ribbon: '5c7c80',
          glyphs: [7, 8, 14, 13],
          schematics: ['tetra:sword/katana/murasama_blade', 'tetra:sword/thousand_cold_nights'],
        }),
      })
      .id(id('crafting/thousand_cold_night_scroll'));

    event
      .shaped('art_of_forging:enigmatic_construct', [' A ', 'ABA', ' A '], {
        A: 'art_of_forging:encoded_canister',
        B: 'art_of_forging:dragon_soul',
      })
      .id(id('crafting/enigmatic_construct'));

    event
      .shaped('art_of_forging:rending_scissor_red', [' AB', ' CA', 'D  '], {
        A: 'create:polished_rose_quartz',
        B: 'art_of_forging:life_fiber',
        C: 'farmersdelight:diamond_knife',
        D: 'minecraft:blaze_rod',
      })
      .id(id('crafting/rending_scissor_red'));

    event
      .shaped('art_of_forging:rending_scissor_purple', [' AB', ' CA', 'D  '], {
        A: 'createutilities:polished_amethyst',
        B: 'art_of_forging:life_fiber',
        C: 'farmersdelight:diamond_knife',
        D: 'minecraft:blaze_rod',
      })
      .id(id('crafting/rending_scissor_purple'));

    event
      .custom({
        type: 'minecraft:crafting_shaped',
        pattern: ['A', 'B', 'C'],
        key: {
          A: { item: 'alexscavesup:dreadbow' },
          B: scrollIngredient(dreadnoughtScrollData),
          C: { item: 'iceandfire:dragonbone_bow' },
        },
        result: scrollResult({
          key: 'bow/stave/remembrance_stave',
          intricate: true,
          material: 1,
          ribbon: 'c10000',
          glyphs: [1, 1, 4, 5],
          schematics: ['tetra:bow/stave/remembrance_stave'],
        }),
      })
      .id(id('crafting/remembrance_scroll'));

    event
      .custom({
        type: 'minecraft:crafting_shaped',
        pattern: ['ABC', ' D ', 'EFG'],
        key: {
          A: { item: 'alexscavesup:shadow_silk' },
          B: { item: 'art_of_forging:life_fiber' },
          C: { item: 'northstar:durable_fabric' },
          D: { item: 'createdelightcore:otherworld_note' },
          E: { tag: 'iceandfire:scales/dragon' },
          F: { item: 'mynethersdelight:hoglin_hide' },
          G: { item: 'alexscavesup:tough_hide' },
        },
        result: scrollResult({
          key: 'bow/string/compound_string',
          details: 'art_of_forging',
          intricate: false,
          material: 1,
          ribbon: '19e588',
          glyphs: [15, 13, 12, 14],
          schematics: [
            'tetra:bow/string/compound_string',
            'tetra:crossbow/string/compound_cross_string',
          ],
        }),
      })
      .id(id('crafting/compound_string_scroll'));

    create
      .sequenced_assembly('art_of_forging:vobrivium_ingot', 'art_of_forging:forged_steel_ingot', [
        create.deploying('art_of_forging:forged_steel_ingot', [
          'art_of_forging:forged_steel_ingot',
          'art_of_forging:vobrite_crystal',
        ]),
        create_new_age.energising(
          'art_of_forging:forged_steel_ingot',
          'art_of_forging:forged_steel_ingot',
          20000
        ),
      ])
      .loops(1)
      .transitionalItem('art_of_forging:forged_steel_ingot')
      .id(id('sequenced_assembly/vobrivium_ingot'));

    create_new_age
      .energising('2x art_of_forging:vobrite_crystal', 'art_of_forging:vobrite_crystal', 2000000)
      .id(id('energising/vobrite_crystal'));

    create
      .sequenced_assembly('art_of_forging:endsteel_ingot', 'art_of_forging:vobrivium_ingot', [
        create.deploying('art_of_forging:vobrivium_ingot', [
          'art_of_forging:vobrivium_ingot',
          'art_of_forging:fragment_of_eden',
        ]),
        create.filling('art_of_forging:vobrivium_ingot', [
          'art_of_forging:vobrivium_ingot',
          Fluid.of('create_dragons_plus:dragon_breath', 250),
        ]),
        create.deploying('art_of_forging:vobrivium_ingot', [
          'art_of_forging:vobrivium_ingot',
          'art_of_forging:heart_of_ender',
        ]),
        create.filling('art_of_forging:vobrivium_ingot', [
          'art_of_forging:vobrivium_ingot',
          Fluid.of('create_dragons_plus:dragon_breath', 250),
        ]),
        vintageimprovements.hammering(
          'art_of_forging:vobrivium_ingot',
          'art_of_forging:vobrivium_ingot'
        ),
      ])
      .loops(1)
      .transitionalItem('art_of_forging:vobrivium_ingot')
      .id(id('sequenced_assembly/endsteel_ingot'));

    vintageimprovements
      .vacuumizing(Fluid.of('createdelightcore:malice_solution', 1000), [
        Fluid.of('netherexp:ectoplasm', 1000),
        'art_of_forging:shards_of_malice',
        'art_of_forging:soul_ember',
      ])
      .id(id('vacuumizing/malice_solution'));

    event
      .custom({
        type: 'vintageimprovements:vacuumizing',
        ingredients: [
          {
            type: 'neoforge:components',
            fluids: 'create:potion',
            amount: 1000,
            components: {
              'minecraft:potion_contents': { potion: 'minecraft:healing' },
              'create:potion_fluid_bottle_type': 'regular',
            },
          },
          { item: 'tetra:dragon_sinew' },
          { item: 'tetra:dragon_sinew' },
          { item: 'northstar:durable_fabric' },
        ],
        results: [{ id: 'art_of_forging:life_fiber', count: 2 }],
        processing_time: 100,
      })
      .id(id('vacuumizing/life_fiber'));

    create
      .sequenced_assembly('art_of_forging:demonic_blade', 'art_of_forging:ancient_blade', [
        create.deploying('art_of_forging:ancient_blade', [
          'art_of_forging:ancient_blade',
          'art_of_forging:shards_of_malice',
        ]),
        create.deploying('art_of_forging:ancient_blade', [
          'art_of_forging:ancient_blade',
          'art_of_forging:fragment_of_eden',
        ]),
        create.filling('art_of_forging:ancient_blade', [
          'art_of_forging:ancient_blade',
          Fluid.of('createdelightcore:malice_solution', 1000),
        ]),
        vintageimprovements.hammering(
          'art_of_forging:ancient_blade',
          'art_of_forging:ancient_blade'
        ),
      ])
      .loops(1)
      .transitionalItem('art_of_forging:ancient_blade')
      .id(id('sequenced_assembly/demonic_blade'));

    create
      .sequenced_assembly('art_of_forging:demonic_axe', 'art_of_forging:ancient_axe', [
        create.deploying('art_of_forging:ancient_axe', [
          'art_of_forging:ancient_axe',
          'art_of_forging:shards_of_malice',
        ]),
        create.deploying('art_of_forging:ancient_axe', [
          'art_of_forging:ancient_axe',
          'art_of_forging:fragment_of_eden',
        ]),
        create.filling('art_of_forging:ancient_axe', [
          'art_of_forging:ancient_axe',
          Fluid.of('createdelightcore:malice_solution', 1000),
        ]),
        vintageimprovements.hammering('art_of_forging:ancient_axe', 'art_of_forging:ancient_axe'),
      ])
      .loops(1)
      .transitionalItem('art_of_forging:ancient_axe')
      .id(id('sequenced_assembly/demonic_axe'));

    create
      .sequenced_assembly('art_of_forging:demonic_flail', 'art_of_forging:ancient_flail', [
        create.deploying('art_of_forging:ancient_flail', [
          'art_of_forging:ancient_flail',
          'art_of_forging:shards_of_malice',
        ]),
        create.deploying('art_of_forging:ancient_flail', [
          'art_of_forging:ancient_flail',
          'art_of_forging:fragment_of_eden',
        ]),
        create.filling('art_of_forging:ancient_flail', [
          'art_of_forging:ancient_flail',
          Fluid.of('createdelightcore:malice_solution', 1000),
        ]),
        vintageimprovements.hammering(
          'art_of_forging:ancient_flail',
          'art_of_forging:ancient_flail'
        ),
        create.deploying('art_of_forging:ancient_flail', [
          'art_of_forging:ancient_flail',
          'iceandfire:chain',
        ]),
      ])
      .loops(1)
      .transitionalItem('art_of_forging:ancient_flail')
      .id(id('sequenced_assembly/demonic_flail'));

    create
      .sequenced_assembly('art_of_forging:sigil_of_eden', 'art_of_forging:shards_of_malice', [
        create.deploying('art_of_forging:shards_of_malice', [
          'art_of_forging:shards_of_malice',
          'art_of_forging:soul_ember',
        ]),
        create.deploying('art_of_forging:shards_of_malice', [
          'art_of_forging:shards_of_malice',
          'art_of_forging:fragment_of_eden',
        ]),
        create.filling('art_of_forging:shards_of_malice', [
          'art_of_forging:shards_of_malice',
          Fluid.of('createdelightcore:malice_solution', 250),
        ]),
        create.pressing('art_of_forging:shards_of_malice', 'art_of_forging:shards_of_malice'),
      ])
      .loops(4)
      .transitionalItem('art_of_forging:shards_of_malice')
      .id(id('sequenced_assembly/sigil_of_eden'));

    create
      .sequenced_assembly('art_of_forging:rending_scissor_complete', 'netherexp:banshee_rod', [
        create.deploying('netherexp:banshee_rod', [
          'netherexp:banshee_rod',
          'art_of_forging:rending_scissor_red',
        ]),
        create.deploying('netherexp:banshee_rod', [
          'netherexp:banshee_rod',
          'art_of_forging:rending_scissor_purple',
        ]),
        vintageimprovements.hammering('netherexp:banshee_rod', 'netherexp:banshee_rod'),
      ])
      .loops(1)
      .transitionalItem('netherexp:banshee_rod')
      .id(id('sequenced_assembly/rending_scissor_complete'));

    create
      .sequenced_assembly(
        'art_of_forging:encoded_canister',
        'createdelightcore:forged_steel_sheet',
        [
          vintageimprovements
            .curving('createdelightcore:forged_steel_sheet', 'createdelightcore:forged_steel_sheet')
            .itemAsHead('art_of_forging:encoded_canister'),
          create.deploying('createdelightcore:forged_steel_sheet', [
            'createdelightcore:forged_steel_sheet',
            'megacells:printed_accumulation_processor',
          ]),
          create.deploying('createdelightcore:forged_steel_sheet', [
            'createdelightcore:forged_steel_sheet',
            'megacells:printed_accumulation_processor',
          ]),
          create.deploying('createdelightcore:forged_steel_sheet', [
            'createdelightcore:forged_steel_sheet',
            Ingredient.of('#c:dusts/redstone'),
          ]),
          create.deploying('createdelightcore:forged_steel_sheet', [
            'createdelightcore:forged_steel_sheet',
            'createdelightcore:forged_steel_sheet',
          ]),
          create.pressing(
            'createdelightcore:forged_steel_sheet',
            'createdelightcore:forged_steel_sheet'
          ),
        ]
      )
      .loops(1)
      .transitionalItem('createdelightcore:forged_steel_sheet')
      .id(id('sequenced_assembly/encoded_canister'));
  });
}
