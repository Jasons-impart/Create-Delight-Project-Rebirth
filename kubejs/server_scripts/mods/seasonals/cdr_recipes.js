ServerEvents.recipes((e) => {
  remove_recipes_id(e, [
    'seasonals:crafting/pumpkin_cake',
    'seasonals:crafting/beetroot_cake',
    'seasonals:crafting/sweet_berry_cake',
  ]);
  remove_recipes_input(e, [
    'seasonals:pumpkin_cake_slice',
    'create_central_kitchen:sweet_berry_cake_slice',
  ]);
  remove_recipes_output(e, [
    'seasonals:pumpkin_cake_slice',
    'create_central_kitchen:sweet_berry_cake_slice',
  ]);
  e.replaceInput({ mod: 'seasonals' }, 'minecraft:wheat', 'create:dough');
  const { create } = e.recipes;
  make_cake(e, '#seasonals:pumpkin_puree', 'seasonals:pumpkin_cake');
  make_cake(e, 'someassemblyrequired:chopped_beetroot', 'seasonals:beetroot_cake');
  e.custom({
    type: 'create:deploying',
    ingredients: [
      cd_item_in('neapolitan:chocolate_cake'),
      cd_item_in('#alexscavesup:sweet_berries'),
    ],
    results: [cd_item_out('seasonals:sweet_berry_cake')],
  }).id('createdelightcore:deploying/sweet_berry_cake');

  create
    .filling('seasonals:glazed_sweet_berries', [
      'minecraft:sweet_berries',
      FluidIngredients('c:honey', 50),
    ])
    .id('seasonals:filling/glazed_sweet_berries');
});
