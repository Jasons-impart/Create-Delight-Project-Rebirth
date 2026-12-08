ServerEvents.recipes((e) => {
  // 增加配方：龙齿合成龙息
  e.shapeless('4x minecraft:dragon_breath', [
    'ends_delight:dragon_tooth',
    '4x minecraft:glass_bottle',
  ]).id('minecraft:dragon_breath_from_dragon_tooth');
  e.recipes.farmersdelight
    .cooking(
      'meals',
      [
        'ends_delight:dried_endermite_meat',
        'ends_delight:chorus_sauce',
        'minecraft:brown_mushroom',
        'createdelightcore:vermicelli',
      ],
      'ends_delight:ender_noodle',
      1.0,
      200
    )
    .id('createdelightcore:food/ender_noodle');
});
