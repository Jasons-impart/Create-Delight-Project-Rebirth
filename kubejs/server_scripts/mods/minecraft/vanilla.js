ServerEvents.recipes((e) => {
  remove_recipes_output(e, ['minecraft:enchanted_golden_apple']);
  remove_recipes_id(e, ['cosmopolitan:farmersdelight/sugar_from_molasses_bottle']);
  const { vintageimprovements, create, createmetallurgy, create_new_age } = e.recipes;
  vintageimprovements
    .pressurizing('minecraft:glowstone_dust', 'minecraft:glow_berries')
    .heated()
    .id('createdelightcore:pressurizing/glowstone_dust');

  create
    .filling('minecraft:golden_apple', [
      'minecraft:apple',
      Fluid.of('createmetallurgy:molten_gold', 450),
    ])
    .id('createdelightcore:filling/golden_apple');
  create
    .filling('minecraft:golden_carrot', [
      'minecraft:carrot',
      Fluid.of('createmetallurgy:molten_gold', 30),
    ])
    .id('createdelightcore:filling/golden_carrot');

  createmetallurgy
    .casting_in_basin(
      'cratedelight:golden_carrot_crate',
      ['farmersdelight:carrot_crate', Fluid.of('createmetallurgy:molten_gold', 450)],
      100,
      true
    )
    .id('createdelightcore:casting_in_basin/golden_carrot_crate');

  vintageimprovements
    .pressurizing(['minecraft:deepslate'], [Fluid.lava(50), '#c:cobblestone'])
    .heated()
    .id('createdelightcore:pressurizing/deepslate');
  create
    .sequenced_assembly(
      [
        CreateItem.of('minecraft:budding_amethyst', 0.1),
        CreateItem.of('minecraft:amethyst_block', 0.9),
      ],
      'minecraft:amethyst_block',
      [
        create.filling('minecraft:amethyst_block', [
          'minecraft:amethyst_block',
          Fluid.of('createdelightcore:spent_liquor', 1000),
        ]),
        create_new_age.energising('minecraft:amethyst_block', 'minecraft:amethyst_block', 20000),
      ]
    )
    .transitionalItem('minecraft:amethyst_block')
    .loops(1)
    .id('createdelightcore:sequenced_assembly/budding_amethyst_from_amethyst_block');

  make_growing_cluster(
    e,
    [
      'minecraft:amethyst_shard',
      'minecraft:small_amethyst_bud',
      'minecraft:medium_amethyst_bud',
      'minecraft:large_amethyst_bud',
      'minecraft:amethyst_cluster',
    ],
    'minecraft:water',
    50
  );
  let iner_1 = 'create_new_age:incomplete_enchanted_golden_apple';
  create
    .sequenced_assembly('minecraft:enchanted_golden_apple', 'minecraft:apple', [
      create.filling(iner_1, [iner_1, Fluid.of('create_enchantment_industry:experience', 120)]),
      cd_deploy(iner_1, [iner_1, 'minecraft:gold_block']),
      cd_deploy(iner_1, [iner_1, 'minecraft:gold_block']),
      create_new_age.energising(iner_1, iner_1, 2000000),
    ])
    .loops(4)
    .transitionalItem(iner_1)
    .id('minecraft:enchanted_golden_apple');

  create
    .compacting(Fluid.of('cosmopolitan:molasses', 500), ['minecraft:sugar_cane', Fluid.water(250)])
    .id('createdelightcore:compacting/molasses_from_sugar_cane');
  create
    .compacting(Fluid.of('cosmopolitan:molasses', 500), ['minecraft:beetroot', Fluid.water(250)])
    .id('createdelightcore:compacting/molasses_from_beetroot');
  create
    .compacting(Fluid.of('cosmopolitan:molasses', 500), [
      '3x alexscavesup:licoroot_vine',
      Fluid.water(250),
    ])
    .id('createdelightcore:compacting/molasses_from_licoroot_vine');
  vintageimprovements
    .pressurizing(
      [Fluid.of('createdelightcore:base_syrup', 500), Fluid.water(500)],
      Fluid.of('cosmopolitan:molasses', 1000)
    )
    .secondaryFluidOutput(1)
    .heated()
    .id('createdelightcore:pressurizing/melted_sugar');

  vintageimprovements
    .vacuumizing('minecraft:blaze_rod', [
      'minecraft:blaze_powder',
      'minecraft:blaze_powder',
      'minecraft:blaze_powder',
      'minecraft:blaze_powder',
      'minecraft:stick',
    ])
    .id('createdelightcore:vacuumizing/blaze_rod');

  e.replaceInput({ id: 'minecraft:sticky_piston' }, 'minecraft:slime_ball', '#c:slimeballs');
});

ServerEvents.tags('minecraft:item', (e) => {
  e.add('create:upright_on_belt', [
    'minecraft:small_amethyst_bud',
    'minecraft:medium_amethyst_bud',
    'minecraft:large_amethyst_bud',
    'minecraft:amethyst_cluster',
  ]);
});
