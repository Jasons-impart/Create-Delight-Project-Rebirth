ServerEvents.recipes((e) => {
  remove_recipes_id(e, ['casualnessdelight:cutting/potato_slice']);
  cutting(e, 'casualnessdelight:potato_slice', 'create_bic_bit:raw_fries');
  cutting(e, 'cosmopolitan:cut_potatoes', 'casualnessdelight:potato_slice');
  cutting(e, 'minecraft:potato', 'cosmopolitan:cut_potatoes');
});
