if (global.hasMod('cosmopolitan')) {
  ServerEvents.recipes((event) => {
    if (!global.hasMod('create')) {
      return;
    }

    const { create, create_new_age, farmersdelight } = event.recipes;
    const id = (path) => `createdelightcore:cosmopolitan/${path}`;

    const cuttingRecipe = (path, input, outputs) => {
      event.remove({ type: 'farmersdelight:cutting', input: input });
      event.recipes.farmersdelight
        .cutting(input, '#c:tools/knife', outputs)
        .id(id(`cutting/${path}`));
    };

    remove_recipes_id(event, [
      'cosmopolitan:create/pressing/wafer_cone',
      'cosmopolitan:farmersdelight/frying/potato_pancakes_from_deep_frying',
      'cosmopolitan:farmersdelight/cutting/fern',
      'cosmopolitan:lush_confiture_bottle_from_glass_bottle',
      'cosmopolitan:general/gulime',
      'cosmopolitan:farmersdelight/jelly_roll',
      'cosmopolitan:farmersdelight/chocolate_roll_from_chocolate',
      'cosmopolitan:farmersdelight/ink_roll',
      'cosmopolitan:neapolitan/classic_ice_cream_from_apple',
      'cosmopolitan:neapolitan/classic_ice_cream',
      'cosmopolitan:neapolitan/seasonals/seasonal_ice_cream',
      'cosmopolitan:neapolitan/seasonals/seasonal_ice_cream_from_pumpkin',
      'cosmopolitan:neapolitan/neapolitan_ice_cream_sandwich',
      'cosmopolitan:neapolitan/classic_ice_cream_sandwich',
      'cosmopolitan:neapolitan/seasonals/seasonal_ice_cream_sandwich',
      'cosmopolitan:general/wafer',
      'cosmopolitan:neapolitan/xfarmersdelight/ice_cream_float',
      'cosmopolitan:filling/create/ice_cream_float',
      'cosmopolitan:general/snow_cone',
      'cosmopolitan:farmersdelight/cooking/lush_confiture_bottle',
      'cosmopolitan:farmersdelight/chocolate_roll',
      'cosmopolitan:brewinandchewin/fermenting/saccharine_rum_from_molasses',
      'cosmopolitan:organic_compost_from_dirt',
      'neapolitan:neapolitan_ice_cream',
      'neapolitan:neapolitan_ice_cream_from_vanilla_ice_cream',
      'cosmopolitan:general/block/copper_frozen_dessert_tub',
      'cosmopolitan:general/block/iron_frozen_dessert_tub',
      'cosmopolitan:general/smithing/netherite_frozen_dessert_tub_from_copper',
      'cosmopolitan:general/smithing/netherite_frozen_dessert_tub_from_iron',
    ]);

    remove_recipes_type(event, ['cosmopolitan:tub_injecting']);

    event.replaceInput(
      { mod: 'cosmopolitan' },
      Ingredient.of('#forge:crops/wheat'),
      Ingredient.of('#c:flours')
    );
    event.replaceInput({ id: 'minecraft:paper' }, 'cosmopolitan:bagasse', 'minecraft:bamboo');

    if (global.hasMod('someassemblyrequired')) {
      event.replaceInput(
        { id: 'cosmopolitan:farmersdelight/cooking/molasses_bottle_from_beetroot' },
        Ingredient.of('#forge:crops/beetroot'),
        'someassemblyrequired:chopped_beetroot'
      );
    }

    if (global.hasMod('ends_delight')) {
      event.replaceOutput(
        { mod: 'cosmopolitan' },
        'cosmopolitan:chorus_fruit_popsicle',
        'ends_delight:chorus_fruit_popsicle'
      );
    }

    event.remove({
      type: 'create:sequenced_assembly',
      output: [
        'cosmopolitan:classic_ice_cream',
        'cosmopolitan:seasonal_ice_cream',
        'neapolitan:neapolitan_ice_cream',
      ],
    });
    event.remove({
      output: [
        'cosmopolitan:bagel',
        'cosmopolitan:delightful_ice_cream',
        'cosmopolitan:delightful_ice_cream_sandwich',
        'cosmopolitan:exquisite_ice_cream',
        'cosmopolitan:exquisite_ice_cream_sandwich',
        'cosmopolitan:neapolitan_ice_cream_bagel',
      ],
    });

    const makeMixedIceCream = (iceCreamBowl, iceCreamSandwich, scoop1, scoop2, scoop3) => {
      const bowlBase = 'minecraft:bowl';
      const bowlPath = iceCreamBowl.split(':')[1];
      const sandwichPath = iceCreamSandwich.split(':')[1];

      event.recipes.create
        .sequenced_assembly(iceCreamBowl, bowlBase, [
          event.recipes.create.deploying(bowlBase, [bowlBase, scoop1]),
          event.recipes.create.deploying(bowlBase, [bowlBase, scoop2]),
          event.recipes.create.deploying(bowlBase, [bowlBase, scoop3]),
        ])
        .loops(1)
        .transitionalItem(bowlBase)
        .id(id(`sequenced_assembly/${bowlPath}`));

      event.recipes.kubejs
        .shapeless(iceCreamBowl, [bowlBase, scoop1, scoop2, scoop3])
        .id(id(`crafting/${bowlPath}`));

      const waferBase = 'cosmopolitan:wafer';
      event.recipes.create
        .sequenced_assembly(`2x ${iceCreamSandwich}`, waferBase, [
          event.recipes.create.deploying(waferBase, [waferBase, scoop1]),
          event.recipes.create.deploying(waferBase, [waferBase, scoop2]),
          event.recipes.create.deploying(waferBase, [waferBase, scoop3]),
          event.recipes.create.deploying(waferBase, [waferBase, waferBase]),
          event.recipes.create.cutting(waferBase, waferBase),
        ])
        .loops(1)
        .transitionalItem(waferBase)
        .id(id(`sequenced_assembly/${sandwichPath}`));

      event.recipes.kubejs
        .shaped(iceCreamSandwich, [' A ', 'BCD', ' A '], {
          A: waferBase,
          B: scoop1,
          C: scoop2,
          D: scoop3,
        })
        .id(id(`crafting/${sandwichPath}`));

      event.recipes.kubejs
        .shapeless(iceCreamSandwich, [iceCreamBowl, waferBase, waferBase])
        .replaceIngredient(iceCreamBowl, bowlBase)
        .id(id(`crafting/${sandwichPath}_from_bowl`));
    };

    if (
      global.hasAllMods([
        'cosmopolitan',
        'create',
        'createdelightcore',
        'alexscavesup',
        'neapolitan',
        'youkaishomecoming',
      ])
    ) {
      makeMixedIceCream(
        'cosmopolitan:classic_ice_cream',
        'cosmopolitan:classic_ice_cream_sandwich',
        'createdelightcore:glow_berry_ice_cream_scoop',
        'createdelightcore:apple_ice_cream_scoop',
        'createdelightcore:carrot_ice_cream_scoop'
      );
      makeMixedIceCream(
        'cosmopolitan:seasonal_ice_cream',
        'cosmopolitan:seasonal_ice_cream_sandwich',
        'alexscavesup:sweetberry_ice_cream_scoop',
        'createdelightcore:pumpkin_ice_cream_scoop',
        'createdelightcore:beetroot_ice_cream_scoop'
      );
      makeMixedIceCream(
        'neapolitan:neapolitan_ice_cream',
        'cosmopolitan:neapolitan_ice_cream_sandwich',
        'alexscavesup:vanilla_ice_cream_scoop',
        'createdelightcore:strawberry_ice_cream_scoop',
        'alexscavesup:chocolate_ice_cream_scoop'
      );
      makeMixedIceCream(
        'cosmopolitan:delightful_ice_cream',
        'cosmopolitan:delightful_ice_cream_sandwich',
        'cosmopolitan:source_berry_pips',
        'cosmopolitan:kabloom_pips',
        'youkaishomecoming:matcha'
      );
      makeMixedIceCream(
        'cosmopolitan:exquisite_ice_cream',
        'cosmopolitan:exquisite_ice_cream_sandwich',
        Ingredient.of('#forge:fruits/chorus'),
        'cosmopolitan:aurora_kohakutou',
        'cosmopolitan:slabfish_jelly_popsicle'
      );
    }

    if (global.hasMod('bakeries')) {
      [
        ['sweet', 'cosmopolitan:berry_syrup'],
        ['spicy', 'cosmopolitan:berry_syrup_spicy'],
        ['sour', 'cosmopolitan:berry_syrup_sour'],
        ['bitter', 'cosmopolitan:berry_syrup_bitter'],
        ['strange', 'cosmopolitan:berry_syrup_strange'],
      ].forEach(([flavor, syrup]) => {
        event.recipes.create
          .sequenced_assembly(
            Item.of('cosmopolitan:jelly_roll', {
              'minecraft:custom_data': { berrySyrupFlavor: flavor },
            }),
            'bakeries:cut_cake_base',
            [
              event.recipes.create.filling('bakeries:cut_cake_base', [
                'bakeries:cut_cake_base',
                Fluid.of(syrup, 250),
              ]),
              event.recipes.create.pressing('bakeries:cut_cake_base', 'bakeries:cut_cake_base'),
            ]
          )
          .loops(1)
          .transitionalItem('bakeries:cut_cake_base')
          .id(id(`sequenced_assembly/jelly_roll_${flavor}`));

        event.recipes.create
          .sequenced_assembly(
            Item.of('cosmopolitan:toffee_apple', {
              'minecraft:custom_data': { berrySyrupFlavor: flavor },
            }),
            'minecraft:apple',
            [
              event.recipes.create.filling('minecraft:apple', [
                'minecraft:apple',
                Fluid.of(syrup, 250),
              ]),
              event.recipes.create.deploying('minecraft:apple', [
                'minecraft:apple',
                'minecraft:stick',
              ]),
            ]
          )
          .loops(1)
          .transitionalItem('minecraft:apple')
          .id(id(`sequenced_assembly/toffee_apple_${flavor}`));

        event.recipes.create
          .sequenced_assembly(
            Item.of('cosmopolitan:toffee_golden_apple', {
              'minecraft:custom_data': { berrySyrupFlavor: flavor },
            }),
            'minecraft:golden_apple',
            [
              event.recipes.create.filling('minecraft:golden_apple', [
                'minecraft:golden_apple',
                Fluid.of(syrup, 250),
              ]),
              event.recipes.create.deploying('minecraft:golden_apple', [
                'minecraft:golden_apple',
                'minecraft:stick',
              ]),
            ]
          )
          .loops(1)
          .transitionalItem('minecraft:golden_apple')
          .id(id(`sequenced_assembly/toffee_golden_apple_${flavor}`));

        event.recipes.create
          .sequenced_assembly(
            Item.of('2x cosmopolitan:berry_cheesecake_bar', {
              'minecraft:custom_data': { berrySyrupFlavor: flavor },
            }),
            'minecraft:cookie',
            [
              event.recipes.create.filling('minecraft:cookie', [
                Ingredient.of('#forge:cookies'),
                Fluid.of(syrup, 250),
              ]),
              event.recipes.create.deploying('minecraft:cookie', [
                'minecraft:cookie',
                'bakeries:foamed_cream',
              ]),
              event.recipes.create.cutting('minecraft:cookie', 'minecraft:cookie'),
            ]
          )
          .loops(1)
          .transitionalItem('minecraft:cookie')
          .id(id(`sequenced_assembly/berry_cheesecake_bar_${flavor}`));
      });

      if (
        global.hasAllMods([
          'cosmopolitan',
          'create',
          'bakeries',
          'createdelightcore',
          'alexscavesup',
        ])
      ) {
        event.recipes.create
          .sequenced_assembly('cosmopolitan:neapolitan_ice_cream_bagel', 'bakeries:bagel', [
            event.recipes.create.deploying('bakeries:bagel', [
              'bakeries:bagel',
              'alexscavesup:vanilla_ice_cream_scoop',
            ]),
            event.recipes.create.deploying('bakeries:bagel', [
              'bakeries:bagel',
              'createdelightcore:strawberry_ice_cream_scoop',
            ]),
            event.recipes.create.deploying('bakeries:bagel', [
              'bakeries:bagel',
              'alexscavesup:chocolate_ice_cream_scoop',
            ]),
            event.recipes.create.deploying('bakeries:bagel', ['bakeries:bagel', 'bakeries:bagel']),
          ])
          .loops(1)
          .transitionalItem('bakeries:bagel')
          .id(id('sequenced_assembly/neapolitan_ice_cream_bagel'));

        event.recipes.kubejs
          .shapeless('cosmopolitan:neapolitan_ice_cream_bagel', [
            'bakeries:bagel',
            'bakeries:bagel',
            'alexscavesup:vanilla_ice_cream_scoop',
            'createdelightcore:strawberry_ice_cream_scoop',
            'alexscavesup:chocolate_ice_cream_scoop',
          ])
          .id(id('crafting/neapolitan_ice_cream_bagel'));
      }
    }

    event.recipes.create
      .filling('cosmopolitan:cream_bun', [
        Ingredient.of('#c:foods/bread'),
        Fluid.of('cosmopolitan:cream', 250),
      ])
      .id(id('filling/cream_bun'));
    event.recipes.create
      .deploying('cosmopolitan:cream_bun', [
        Ingredient.of('#c:foods/bread'),
        Ingredient.of('#c:creams'),
      ])
      .id(id('deploying/cream_bun'));

    event.recipes.create
      .mixing('cosmopolitan:gulime', [
        Fluid.of('createdelightcore:slime', 270),
        'minecraft:carved_pumpkin',
      ])
      .id(id('mixing/gulime'));
    event.recipes.kubejs
      .shapeless('cosmopolitan:gulime', ['minecraft:carved_pumpkin', 'minecraft:slime_block'])
      .id(id('crafting/gulime'));

    event.recipes.create
      .filling(Item.of('cosmopolitan:cream'), [
        'minecraft:bowl',
        Fluid.of('cosmopolitan:cream', 250),
      ])
      .id(id('filling/cream'));
    event.recipes.create
      .filling('cosmopolitan:cream_bucket', [
        'minecraft:bucket',
        Fluid.of('cosmopolitan:cream', 1000),
      ])
      .id(id('filling/cream_bucket'));

    if (global.hasAllMods(['createdieselgenerators', 'farmersdelight'])) {
      event.recipes.create
        .compacting(
          [
            Fluid.of('cosmopolitan:birch_sap', 10),
            '4x createdieselgenerators:wood_chip',
            CreateItem.of('farmersdelight:tree_bark', 0.5),
          ],
          'minecraft:birch_log'
        )
        .heated()
        .id(id('compacting/birch_sap'));
    }

    [
      ['spicy', 'cosmopolitan:spicy_berry_syrup_block', 'cosmopolitan:berry_syrup_spicy'],
      ['sour', 'cosmopolitan:sour_berry_syrup_block', 'cosmopolitan:berry_syrup_sour'],
      ['bitter', 'cosmopolitan:bitter_berry_syrup_block', 'cosmopolitan:berry_syrup_bitter'],
      ['strange', 'cosmopolitan:strange_berry_syrup_block', 'cosmopolitan:berry_syrup_strange'],
      ['sweet', 'cosmopolitan:berry_syrup_block', 'cosmopolitan:berry_syrup'],
    ].forEach(([flavor, blockId, fluidId]) => {
      event.recipes.create
        .compacting(blockId, Fluid.of(fluidId, 1000))
        .id(id(`compacting/${flavor}_berry_syrup_block`));
    });

    if (global.hasAllMods(['farmersdelight', 'createdelightcore'])) {
      if (global.hasMod('butchercraft')) {
        event.recipes.create
          .mixing(Fluid.of('createdelightcore:lush_confiture_jello', 125), [
            Ingredient.of('#c:gelatin'),
            Fluid.of('createdelightcore:lush_confiture_jelly', 125),
          ])
          .heated()
          .id(id('mixing/lush_confiture_jello'));
      }

      event.recipes.farmersdelight
        .cooking(
          'misc',
          [
            'minecraft:glow_berries',
            'minecraft:glow_berries',
            'cosmopolitan:arbutus_berries',
            'cosmopolitan:arbutus_berries',
            'minecraft:sugar',
          ],
          'createdelightcore:lush_confiture_jelly_bottle',
          0.5,
          600,
          'minecraft:glass_bottle'
        )
        .id(id('cooking/lush_confiture_bottle'));

      event.recipes.create
        .compacting(
          'createdelightcore:lush_confiture_jelly',
          Fluid.of('createdelightcore:lush_confiture_jelly', 1000)
        )
        .id(id('compacting/lush_confiture_jelly'));
      event.recipes.create
        .compacting(
          'createdelightcore:lush_confiture_jello',
          Fluid.of('createdelightcore:lush_confiture_jello', 1000)
        )
        .id(id('compacting/lush_confiture_jello'));
    }

    if (global.hasAllMods(['createdelightcore', 'farmersdelight'])) {
      [
        [
          'spring_soda',
          'createdelightcore:spring_soda',
          [
            Fluid.of('cosmopolitan:birch_sap', 250),
            '2x cosmopolitan:wheatgrass',
            'minecraft:pink_petals',
          ],
        ],
        [
          'summer_cordial',
          'createdelightcore:summer_cordial',
          [
            Fluid.of('create:honey', 250),
            '2x minecraft:melon_slice',
            'minecraft:flowering_azalea_leaves',
          ],
        ],
        [
          'autumn_tea',
          'createdelightcore:autumn_tea',
          [
            Fluid.of('create:honey', 250),
            Ingredient.of('#c:flours'),
            Ingredient.of('#c:flours'),
            'minecraft:cornflower',
          ],
        ],
        [
          'winter_glogg',
          'createdelightcore:winter_glogg',
          [
            Fluid.of('cosmopolitan:birch_sap', 250),
            '2x minecraft:sweet_berries',
            'farmersdelight:tree_bark',
          ],
        ],
      ].forEach(([name, fluidId, ingredients]) => {
        event.recipes.create
          .mixing(Fluid.of(fluidId, 250), ingredients)
          .heated()
          .id(id(`mixing/${name}`));
        event.recipes.create
          .filling(`cosmopolitan:${name}`, ['minecraft:glass_bottle', Fluid.of(fluidId, 250)])
          .id(id(`filling/${name}`));
        event.recipes.create
          .emptying([Fluid.of(fluidId, 250), 'minecraft:glass_bottle'], `cosmopolitan:${name}`)
          .id(id(`emptying/${name}`));
      });
    }

    if (
      global.hasAllMods(['cosmopolitan', 'create', 'create_enchantment_industry', 'create_new_age'])
    ) {
      event.recipes.create
        .sequenced_assembly(
          'cosmopolitan:enchanted_golden_arbutus_berries',
          'cosmopolitan:arbutus_berries',
          [
            event.recipes.create.filling('cosmopolitan:arbutus_berries', [
              'cosmopolitan:arbutus_berries',
              Fluid.of('create_enchantment_industry:experience', 120),
            ]),
            event.recipes.create.deploying('cosmopolitan:arbutus_berries', [
              'cosmopolitan:arbutus_berries',
              'minecraft:gold_block',
            ]),
            event.recipes.create.deploying('cosmopolitan:arbutus_berries', [
              'cosmopolitan:arbutus_berries',
              'minecraft:gold_block',
            ]),
            create_new_age.energising(
              'cosmopolitan:arbutus_berries',
              'cosmopolitan:arbutus_berries',
              2000000
            ),
          ]
        )
        .loops(4)
        .transitionalItem('cosmopolitan:arbutus_berries')
        .id(id('sequenced_assembly/enchanted_golden_arbutus_berries'));
    }

    if (global.hasMod('createmetallurgy')) {
      event.recipes.create
        .filling('cosmopolitan:golden_arbutus_berries', [
          'cosmopolitan:arbutus_berries',
          Fluid.of('createmetallurgy:molten_gold', 450),
        ])
        .id(id('filling/golden_arbutus_berries'));
    }

    if (global.hasAllMods(['cosmopolitan', 'farmersdelight', 'alexscavesup'])) {
      cuttingRecipe('fern', 'minecraft:fern', [
        'minecraft:wheat_seeds',
        { id: 'alexscavesup:fiddlehead', count: 1, chance: 0.75 },
        { id: 'alexscavesup:fiddlehead', count: 1, chance: 0.25 },
      ]);
      cuttingRecipe('large_fern', 'minecraft:large_fern', [
        'minecraft:wheat_seeds',
        'alexscavesup:fiddlehead',
        { id: 'alexscavesup:fiddlehead', count: 1, chance: 0.25 },
      ]);
      cuttingRecipe('curly_fern', 'alexscavesup:curly_fern', [
        'minecraft:wheat_seeds',
        'alexscavesup:fiddlehead',
        { id: 'alexscavesup:fiddlehead', count: 1, chance: 0.25 },
      ]);
    }

    if (global.hasMod('bakeries')) {
      event.recipes.kubejs
        .shapeless('cosmopolitan:jelly_roll', [
          'bakeries:cut_cake_base',
          'cosmopolitan:berry_syrup_bottle',
        ])
        .id(id('crafting/jelly_roll'));

      [
        ['create:chocolate', 'chocolate_roll_from_chocolate'],
        ['create_confectionery:black_chocolate', 'chocolate_roll_from_black_chocolate'],
        ['create_confectionery:white_chocolate', 'chocolate_roll_from_white_chocolate'],
        ['create_confectionery:ruby_chocolate', 'chocolate_roll_from_ruby_chocolate'],
      ].forEach(([fluidId, path]) => {
        if (!global.fluidExists(fluidId)) {
          return;
        }
        event.recipes.create
          .sequenced_assembly('cosmopolitan:chocolate_roll', 'bakeries:cut_cake_base', [
            event.recipes.create.filling('bakeries:cut_cake_base', [
              'bakeries:cut_cake_base',
              Fluid.of(fluidId, 250),
            ]),
            event.recipes.create.pressing('bakeries:cut_cake_base', 'bakeries:cut_cake_base'),
          ])
          .loops(1)
          .transitionalItem('bakeries:cut_cake_base')
          .id(id(`sequenced_assembly/${path}`));
      });

      event.recipes.kubejs
        .shapeless('cosmopolitan:chocolate_roll', [
          'bakeries:cut_cake_base',
          'create:bar_of_chocolate',
        ])
        .id(id('crafting/chocolate_roll_from_chocolate'));

      if (global.fluidExists('create_dragons_plus:black_dye')) {
        event.recipes.create
          .sequenced_assembly('cosmopolitan:ink_roll', 'bakeries:cut_cake_base', [
            event.recipes.create.filling('bakeries:cut_cake_base', [
              'bakeries:cut_cake_base',
              Fluid.of('create_dragons_plus:black_dye', 250),
            ]),
            event.recipes.create.deploying('bakeries:cut_cake_base', [
              'bakeries:cut_cake_base',
              'minecraft:glow_ink_sac',
            ]),
            event.recipes.create.pressing('bakeries:cut_cake_base', 'bakeries:cut_cake_base'),
          ])
          .loops(1)
          .transitionalItem('bakeries:cut_cake_base')
          .id(id('sequenced_assembly/ink_roll'));
      }

      event.recipes.kubejs
        .shapeless('cosmopolitan:ink_roll', [
          'bakeries:cut_cake_base',
          'minecraft:ink_sac',
          'minecraft:glow_ink_sac',
        ])
        .id(id('crafting/ink_roll'));

      if (global.hasMod('createdelightcore')) {
        event.recipes.create
          .filling('cosmopolitan:tuber_puree_with_confiture', [
            'cosmopolitan:tuber_puree',
            Fluid.of('createdelightcore:lush_confiture_jelly', 125),
          ])
          .id(id('filling/tuber_puree_with_confiture'));
        event.recipes.create
          .filling('cosmopolitan:tuber_puree_cone_with_confiture', [
            'cosmopolitan:tuber_puree_cone',
            Fluid.of('createdelightcore:lush_confiture_jelly', 50),
          ])
          .id(id('filling/tuber_puree_cone_with_confiture'));
      }
    }

    if (global.hasMod('alexscavesup')) {
      event.recipes.kubejs
        .shaped('alexscavesup:wafer_cookie_block', ['AA', 'AA'], {
          A: 'cosmopolitan:wafer',
        })
        .id(id('crafting/wafer_cookie_block'));
    }

    if (global.hasMod('createdelightcore')) {
      event.recipes.create
        .pressing('createdelightcore:raw_potato_pancake', 'minecraft:potato')
        .id(id('pressing/raw_potato_pancake'));
      if (global.hasAllMods(['farmersdelight', 'ratatouille'])) {
        event.recipes.kubejs
          .shapeless('createdelightcore:wafer_dough', [
            'farmersdelight:wheat_dough',
            'ratatouille:cocoa_powder',
          ])
          .id(id('crafting/wafer_dough'));
      }

      if (global.hasMod('refurbished_furniture')) {
        event
          .custom({
            type: 'refurbished_furniture:oven_baking',
            category: 'food',
            ingredient: { item: 'createdelightcore:wafer_dough' },
            result: { count: 1, id: 'cosmopolitan:wafer' },
            time: 100,
          })
          .id(id('oven_baking/wafer_from_wafer_dough'));
      }
      if (global.hasMod('ratatouille')) {
        event.recipes.ratatouille
          .baking('cosmopolitan:wafer', 'createdelightcore:wafer_dough')
          .processingTime(100)
          .id(id('baking/wafer_from_wafer_dough'));
      }
    }

    if (
      global.hasAllMods(['cosmopolitan', 'farmersdelight', 'fruitsdelight', 'createdelightcore'])
    ) {
      event.recipes.farmersdelight
        .cooking(
          'misc',
          [
            Ingredient.of('#fruitsdelight:jello'),
            'minecraft:sugar',
            Ingredient.of('#c:salad_ingredients'),
          ],
          'cosmopolitan:jello_salad',
          1.0,
          200,
          'minecraft:bowl'
        )
        .id(id('cooking/jello_salad'));
    }

    if (global.hasMod('neapolitan')) {
      event.recipes.kubejs
        .shapeless('cosmopolitan:ice_cream_float', [
          'neapolitan:vanilla_ice_cream',
          'cosmopolitan:spring_soda',
          'minecraft:glass_bottle',
        ])
        .id(id('crafting/ice_cream_float'));
    }

    if (global.hasMod('alexscavesup')) {
      event.recipes.create
        .deploying('cosmopolitan:ice_cream_float', [
          'cosmopolitan:spring_soda',
          'alexscavesup:vanilla_ice_cream_scoop',
        ])
        .id(id('deploying/ice_cream_float'));
    }

    event.recipes.kubejs
      .shapeless('cosmopolitan:snow_cone', [
        'cosmopolitan:wafer_cone',
        'minecraft:snowball',
        'minecraft:honey_bottle',
        Ingredient.of('#c:dyes'),
        Ingredient.of('#c:dyes'),
      ])
      .id(id('crafting/snow_cone'));

    event.recipes.create
      .sequenced_assembly('cosmopolitan:snow_cone', 'cosmopolitan:wafer_cone', [
        event.recipes.create.deploying('cosmopolitan:wafer_cone', [
          'cosmopolitan:wafer_cone',
          'minecraft:snowball',
        ]),
        event.recipes.create.filling('cosmopolitan:wafer_cone', [
          'cosmopolitan:wafer_cone',
          Fluid.of('create:honey', 250),
        ]),
        event.recipes.create.deploying('cosmopolitan:wafer_cone', [
          'cosmopolitan:wafer_cone',
          Ingredient.of('#c:dyes'),
        ]),
        event.recipes.create.deploying('cosmopolitan:wafer_cone', [
          'cosmopolitan:wafer_cone',
          Ingredient.of('#c:dyes'),
        ]),
      ])
      .loops(1)
      .transitionalItem('cosmopolitan:wafer_cone')
      .id(id('sequenced_assembly/snow_cone'));
  });
}
