ServerEvents.recipes((e) => {
  e.replaceInput(
    { id: 'mynethersdelight:cooking/spicy_noodle_soup' },
    'mynethersdelight:ghasta',
    'createdelightcore:vermicelli'
  );
  // 挂面合成
  e.recipes.ratatouille
    .squeezing('createdelightcore:vermicelli', 'bakeries:whole_wheat_dough')
    .id('createdelightcore:squeezing/vermicelli');
  // 挂面相关
  e.recipes.farmersdelight
    .cooking(
      'meals',
      [
        'minecraft:carrot',
        'minecraft:brown_mushroom',
        'createdelightcore:vermicelli',
        'farmersdelight:cabbage',
        'minecraft:carrot',
      ],
      'farmersdelight:vegetable_noodles',
      1.0,
      200
    )
    .id('createdelightcore:cooking/vegetable_noodles')
    .container('bowl');
  e.recipes.farmersdelight
    .cooking(
      'meals',
      [
        'createdelightcore:vermicelli',
        'farmersdelight:fried_egg',
        'minecraft:dried_kelp',
        'minecraft:porkchop',
      ],
      'farmersdelight:noodle_soup',
      1.0,
      200
    )
    .id('createdelightcore:cooking/noodle_soup')
    .container('bowl');
  e.recipes.farmersdelight
    .cooking(
      'meals',
      [
        'minecraft:beef',
        'minecraft:beef',
        'createdelightcore:board_noodles',
        'minecraft:carrot',
        'farmersdelight:cabbage',
        'farmersdelight:onion',
      ],
      'casualnessdelight:beef_noodles',
      1.0,
      200
    )
    .id('createdelightcore:cooking/beef_noodles')
    .container('bowl');
  // 板面相关
  e.recipes.create
    .sequenced_assembly('4x createdelightcore:board_noodles', 'bakeries:whole_wheat_dough', [
      e.recipes.create.pressing('bakeries:whole_wheat_dough', 'bakeries:whole_wheat_dough'),
      e.recipes.create.cutting('bakeries:whole_wheat_dough', 'bakeries:whole_wheat_dough'),
    ])
    .transitionalItem('bakeries:whole_wheat_dough')
    .loops(2)
    .id('createdelightcore:recipes/board_noodles');
  cutting(e, 'bakeries:whole_wheat_dough', 'createdelightcore:board_noodles');
});
