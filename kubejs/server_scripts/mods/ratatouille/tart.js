ServerEvents.recipes((e) => {
  const { vintageimprovements, create } = e.recipes;

  remove_recipes_id(e, ['bakeries:raw_egg_tart', 'bakeries:dough_crafting_table/egg_tart_shell']);
  e.recipes.bakeries
    .dough_crafting_table('3x bakeries:egg_tart_shell', 'createdelightcore:puff_pastry')
    .id('createdelightcore:dough_crafting_table/egg_tart_shell');
  create
    .mixing(Fluid.of('createdelightcore:egg_tart_fluid', 1000), [
      FluidIngredients('c:egg_yolk', 750),
      Fluid.of('cosmopolitan:cream', 250),
      '2x minecraft:sugar',
    ])
    .id('createdelightcore:mixing/egg_tart_fluid');
  create
    .filling('bakeries:raw_egg_tart', [
      Fluid.of('createdelightcore:egg_tart_fluid', 250),
      'bakeries:egg_tart_shell',
    ])
    .id('createdelightcore:filling/egg_tart_fluid');

  vintageimprovements
    .curving('3x bakeries:egg_tart_shell', 'createdelightcore:puff_pastry')
    .mode(1)
    .id('createdelightcore:curving/egg_tart_shell');
  baking(e, 'bakeries:raw_egg_tart', 'bakeries:egg_tart', 1, 'food', 100);
  cd_deploy('fruitsdelight:lemon_tart', ['bakeries:egg_tart', 'fruitsdelight:lemon_slice']).id(
    'createdelightcore:deploying/lemon_tart'
  );
  cd_deploy('fruitsdelight:fig_tart', ['bakeries:egg_tart', 'fruitsdelight:fig']).id(
    'createdelightcore:deploying/fig_tart'
  );
});
