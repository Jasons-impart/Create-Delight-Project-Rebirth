ServerEvents.recipes((e) => {
  e.recipes.createoreexcavation
    .vein('{"text": "可可原浆"}', 'ratatouille:cocoa_liquor_bucket')
    .placement(128, 8, 1919810)
    .biomeWhitelist('createdelightcore:has_cocoa_liquor')
    .id('createdelightcore:cocoa_liquor_vein');
  e.recipes.createoreexcavation
    .vein('{"text": "蜂蜜"}', 'create:honey_bucket')
    .placement(128, 8, 114514)
    .biomeWhitelist('createdelightcore:has_honey')
    .id('createdelightcore:honey_vein');
  e.recipes.createoreexcavation
    .extracting(
      Fluid.of('ratatouille:cocoa_liquor', 100),
      'createdelightcore:cocoa_liquor_vein',
      100
    )
    .stress(1024)
    .id('createdelightcore:cocoa_liquor_extract');
  e.recipes.createoreexcavation
    .extracting(Fluid.of('create:honey', 100), 'createdelightcore:honey_vein', 100)
    .stress(1024)
    .fluid(Fluid.of('the_bumblezone:sugar_water_still', 250))
    .id('createdelightcore:honey_extract');
});

ServerEvents.tags('minecraft:worldgen/biome', (e) => {
  e.add('createdelightcore:has_cocoa_liquor', ['alexscavesup:candy_cavity']);
  e.add('createdelightcore:has_honey', [
    'the_bumblezone:crystal_canyon',
    'the_bumblezone:floral_meadow',
    'the_bumblezone:hive_pillar',
    'the_bumblezone:hive_wall',
    'the_bumblezone:howling_constructs',
    'the_bumblezone:pollinated_fields',
    'the_bumblezone:pollinated_pillar',
    'the_bumblezone:sugar_water_floor',
  ]);
});
