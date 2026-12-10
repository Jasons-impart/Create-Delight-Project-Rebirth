if (
  global.hasAllMods([
    'butchercraft',
    'create',
    'farmersdelight',
    'dumplings_delight',
    'vintagedelight',
    'createdelightcore',
  ])
) {
  ServerEvents.recipes((event) => {
    const { create, farmersdelight } = event.recipes;
    const id = (path) => `createdelightcore:butchercraft/${path}`;

    // 九转大肠
    const transitionalTripe = 'butchercraft:cooked_tripe';
    create
      .sequenced_assembly(
        'createdelightcore:braised_intestines_in_brown_sauce',
        'butchercraft:cooked_tripe',
        [
          create.cutting(transitionalTripe, transitionalTripe),
          create.deploying(transitionalTripe, [transitionalTripe, 'dumplings_delight:greenonion']),
          create.deploying(transitionalTripe, [transitionalTripe, 'butchercraft:lard']),
          create.filling(transitionalTripe, [
            transitionalTripe,
            Fluid.of('createdelightcore:vinegar', 250),
          ]),
          create.deploying(transitionalTripe, [transitionalTripe, 'minecraft:bowl']),
        ]
      )
      .transitionalItem(transitionalTripe)
      .loops(1)
      .id(id('sequenced_assembly/braised_intestines_in_brown_sauce'));

    farmersdelight
      .cooking(
        'meals',
        [
          'butchercraft:cooked_tripe',
          'dumplings_delight:greenonion',
          'butchercraft:lard',
          'vintagedelight:vinegar_bottle',
        ],
        'createdelightcore:braised_intestines_in_brown_sauce',
        1.0,
        200,
        'minecraft:bowl'
      )
      .id(id('cooking/braised_intestines_in_brown_sauce'));

    // 开水白菜
    create
      .mixing('createdelightcore:boiling_water_cabbage', [
        'dumplings_delight:chinese_cabbage',
        'minecraft:bowl',
        'vintagedelight:salt_dust',
        Fluid.water(500),
      ])
      .heated()
      .id(id('mixing/boiling_water_cabbage'));

    farmersdelight
      .cooking(
        'meals',
        [
          'dumplings_delight:chinese_cabbage',
          'vintagedelight:salt_dust',
          'minecraft:water_bucket',
        ],
        'createdelightcore:boiling_water_cabbage',
        1.0,
        200,
        'minecraft:bowl'
      )
      .id(id('cooking/boiling_water_cabbage'));
  });
}
