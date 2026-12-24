// priority: 900
// 由 CDR main 自动提取的增量（Northeast China Delight）。每条配方都做存在性守卫，缺物品时静默跳过。
ServerEvents.recipes((event) => {
  const e = event;
  const run = (ids, fn) => {
    if (!ids.every((id) => !id.includes(':') || global.cdrHasItem(id))) return;
    try {
      fn();
    } catch (err) {
      console.warn('[CDR增量跳过] ' + err);
    }
  };
  run([], () => {
    const youkai = e.recipes.youkaishomecoming;
  });
});

ServerEvents.tags('item', (e) => {
  const add = (tag, ids) => {
    const ok = ids.filter((id) => !id.includes(':') || global.cdrHasItem(id));
    if (!ok.length) return;
    try {
      e.add(tag, ok);
    } catch (err) {
      console.warn('[CDR标签跳过] ' + err);
    }
  };
  add('eclipticseasons:crops/moist_humid', [
    'northeastchinadelight:hazel_mushroom',
    'northeastchinadelight:hazel_mushroom_colony',
  ]);
  add('c:hidden_from_recipe_viewers', ['northeastchinadelight:sea_water_bucket']);
  add('createdelightcore:order/sauce', ['northeastchinadelight:soy_sauce']);
  add('c:hidden_from_recipe_viewers', [
    'northeastchinadelight:vinegar',
    'northeastchinadelight:flowing_vinegar',
    'northeastchinadelight:vegetable_oil',
    'northeastchinadelight:flowing_vegetable_oil',
    'northeastchinadelight:soy_milk',
    'northeastchinadelight:flowing_soy_milk',
    'youkaishomecoming:soy_sauce',
  ]);
  add('quality_food_fluids:quality_fluids', ['northeastchinadelight:soy_sauce']);
});
