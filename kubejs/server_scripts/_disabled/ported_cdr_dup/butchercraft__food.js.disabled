ServerEvents.recipes((e) => {
  //九转大肠
  let iner = 'butchercraft:cooked_tripe';
  e.recipes.create
    .sequenced_assembly(
      'createdelightcore:braised_intestines_in_brown_sauce',
      'butchercraft:cooked_tripe',
      [
        cd_step_cutting(iner, iner),
        cd_step_deploying(iner, iner, 'dumplings_delight:greenonion'),
        cd_step_deploying(iner, iner, 'butchercraft:lard'),
        cd_step_filling(iner, iner, 'createdelightcore:vinegar', 250),
        cd_step_deploying(iner, iner, 'minecraft:bowl'),
      ]
    )
    .transitionalItem(iner)
    .loops(1)
    .id('createdelightcore:braised_intestines_in_brown_sauce');
  e.recipes.farmersdelight
    .cooking('meals', [
        'butchercraft:cooked_tripe',
        'dumplings_delight:greenonion',
        'butchercraft:lard',
        'vintagedelight:vinegar_bottle',
      ],
      'createdelightcore:braised_intestines_in_brown_sauce',
      1.0,
      200,
      'bowl'
    )
    .id('createdelightcore:cooking/braised_intestines_in_brown_sauce');
  //开水白菜
  e.recipes.create
    .mixing('createdelightcore:boiling_water_cabbage', [
      'dumplings_delight:chinese_cabbage',
      'minecraft:bowl',
      'vintagedelight:salt_dust',
      Fluid.of('minecraft:water', 500),
    ])
    .heated()
    .id('createdelightcore:boiling_water_cabbage');
  e.recipes.farmersdelight
    .cooking('meals', ['dumplings_delight:chinese_cabbage', 'vintagedelight:salt_dust', 'minecraft:water_bucket'],
      'createdelightcore:boiling_water_cabbage',
      1.0,
      200,
      'bowl'
    )
    .id('createdelightcore:cooking/boiling_water_cabbage');
});
