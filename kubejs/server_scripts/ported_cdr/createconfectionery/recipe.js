ServerEvents.recipes((e) => {
  remove_recipes_id(e, [
  ]);

  e.replaceInput(
    { id: 'create_confectionery:black_chocolate_candy_1_recipe' },
    '#c:bars/chocolate',
    'create:bar_of_chocolate'
  );
  e.replaceInput(
    { id: 'create_confectionery:white_chocolate_candy_1_recipe' },
    '#c:bars/chocolate',
    'create:bar_of_chocolate'
  );
  e.replaceInput(
    { id: 'create_confectionery:ruby_chocolate_candy_1_recipe' },
    '#c:bars/chocolate',
    'create:bar_of_chocolate'
  );
  const { create } = e.recipes;


});
