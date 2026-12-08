ServerEvents.tags('item', (e) => {
  e.add('c:whipped_cream', ['cosmopolitan:cream_bucket', 'cosmopolitan:cream']);
  e.add('c:animal_oil', ['butchercraft:lard', 'createdelightcore:butter']);
});

ServerEvents.recipes((e) => {
  e.replaceInput(
    { id: 'mynethersdelight:cooking/crimson_stroganoff' },
    Ingredient.of('#c:drinks/milk'),
    Ingredient.of('#c:cream')
  );
  e.recipes.create
    .mixing(Fluid.of('cosmopolitan:cream', 500), Fluid.of('cosmopolitan:condensed_milk', 250))
    .id('createdelightcore:mixing/cream');

  e.recipes.create
    .mixing(Fluid.of('cosmopolitan:condensed_milk', 250), [
      Fluid.of('minecraft:milk', 250),
      'minecraft:sugar',
    ])
    .heated()
    .id('createdelightcore:mixing/condensed_milk');
  e.recipes.create
    .mixing(Fluid.of('cosmopolitan:condensed_milk', 250), [
      Fluid.of('minecraft:milk', 250),
      Fluid.of('createdelightcore:base_syrup', 50),
    ])
    .heated()
    .id('createdelightcore:mixing/condensed_milk_from_syrup');
  centrifugation(
    e,
    [Fluid.of('cosmopolitan:cream', 750), Fluid.of('minecraft:water', 250)],
    [Fluid.of('minecraft:milk', 1000), 'minecraft:sugar']
  ).id('createdelightcore:big_centrifugation/whipped_cream');
  e.recipes.create
    .mixing('createdelightcore:butter', Fluid.of('cosmopolitan:cream', 250))
    .id('createdelightcore:compacting/butter');
  e.recipes.kubejs
    .shapeless('4x createdelightcore:butter', 'cosmopolitan:cream_bucket')
    .replaceIngredient('cosmopolitan:cream_bucket', 'minecraft:bucket')
    .id('createdelightcore:crafting/butter');
  // 开酥
  e.recipes.kubejs
    .shapeless('createdelightcore:oil_dough', [Ingredient.of('#c:animal_oil'), 'create:dough'])
    .id('createdelightcore:crafting/oil_dough');
  let iner = 'createdelightcore:oil_dough_with_butter';
  e.recipes.create
    .sequenced_assembly('4x createdelightcore:puff_pastry', 'createdelightcore:oil_dough', [
      cd_step_deploying(iner, iner, Ingredient.of('#c:animal_oil')),
      cd_step_pressing(iner, iner),
      cd_step_deploying(iner, iner, Ingredient.of('#c:animal_oil')),
      cd_step_pressing(iner, iner),
      cd_step_cutting(iner, iner),
    ])
    .transitionalItem(iner)
    .loops(1)
    .id('createdelightcore:sequenced_assembly/puff_pastry');
});
