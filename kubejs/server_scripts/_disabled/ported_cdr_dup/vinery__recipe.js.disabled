ServerEvents.recipes((e) => {
  remove_recipes_id(e, [
    'vinery:straw_hat',
    'vinery:winemaker_apron',
    'vinery:winemaker_leggings',
    'vinery:winemaker_boots',
    'vinery:apples',
    'vinery:apple_bag',
  ]);
  // nethervinery 未安装，对应拆箱配方跳过
  if (cd_stack_ok('nethervinery:warped_grape')) {
    e.recipes.kubejs
      .shapeless('9x nethervinery:warped_grape', 'nethervinery:warped_grape_crate')
      .id('createdelightcore:warped_grape_from_crate');
  }
  if (cd_stack_ok('nethervinery:crimson_grape')) {
    e.recipes.kubejs
      .shapeless('9x nethervinery:crimson_grape', 'nethervinery:crimson_grape_crate')
      .id('createdelightcore:crimson_grape_from_crate');
  }
});
