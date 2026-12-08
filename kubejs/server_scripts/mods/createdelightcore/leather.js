ServerEvents.recipes((e) => {
  remove_recipes_id(e, ['youkaishomecoming:leather_from_rotten_flesh_drying']);
  const { create, vintageimprovements, create_dragons_plus } = e.recipes;
  create_dragons_plus
    .freezing('minecraft:leather', 'createdelightcore:unfinished_leather')
    .id('createdelightcore:fan_freezing/unfinished_leather');
  vintageimprovements
    .pressurizing('createdelightcore:unfinished_leather', [
      Fluid.of('createdelightcore:slime', 45),
      '#createdelightcore:leather_ingredient',
    ])
    .heated()
    .id('createdelightcore:pressurizing/unfinished_leather');
});

ServerEvents.tags('minecraft:item', (e) => {
  e.add('createdelightcore:leather_ingredient', [
    'minecraft:cactus',
    'minecraft:rotten_flesh',
    'fruitsdelight:pineapple_sapling',
    'farmersdelight:canvas',
  ]);
});
