// priority: 900
// 由 CDR main 自动提取的增量（AE2）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['ae2:energy_cell'], () => {
    event.recipes.create_new_age
      .energising(
        'ae2:energy_cell',
        Item.of('ae2:energy_cell', { 'ae2:stored_energy': 200000.0 }).weakNBT(),
        400000
      )
      .id('createdelightcore:energising/energy_cell');
  });
  run(['ae2:dense_energy_cell'], () => {
    event.recipes.create_new_age
      .energising(
        'ae2:dense_energy_cell',
        Item.of('ae2:dense_energy_cell', { 'ae2:stored_energy': 1600000.0 }).weakNBT(),
        3200000
      )
      .id('createdelightcore:energising/dense_energy_cell');
  });
  run(['megacells:mega_energy_cell'], () => {
    event.recipes.create_new_age
      .energising(
        'megacells:mega_energy_cell',
        Item.of('megacells:mega_energy_cell', { 'ae2:stored_energy': 12800000.0 }).weakNBT(),
        25600000
      )
      .id('createdelightcore:energising/mega_energy_cell');
  });
  run(['ae2:fluix_covered_cable'], () => {
    event.recipes.create_dragons_plus
      .freezing(
        'ae2:fluix_covered_cable',
        Ingredient.of('#ae2:covered_cable').subtract('ae2:fluix_covered_cable')
      )
      .id('createdelightcore:fan_freezing/fluix_covered_cable');
  });
  run(['ae2:fluix_glass_cable'], () => {
    event.recipes.create_dragons_plus
      .freezing(
        'ae2:fluix_glass_cable',
        Ingredient.of('#ae2:glass_cable').subtract('ae2:fluix_glass_cable')
      )
      .id('createdelightcore:fan_freezing/fluix_glass_cable');
  });
  run(['ae2:fluix_covered_dense_cable'], () => {
    event.recipes.create_dragons_plus
      .freezing(
        'ae2:fluix_covered_dense_cable',
        Ingredient.of('#ae2:covered_dense_cable').subtract('ae2:fluix_covered_dense_cable')
      )
      .id('createdelightcore:fan_freezing/fluix_covered_dense_cable');
  });
  run(['ae2:fluix_smart_cable'], () => {
    event.recipes.create_dragons_plus
      .freezing(
        'ae2:fluix_smart_cable',
        Ingredient.of('#ae2:smart_cable').subtract('ae2:fluix_smart_cable')
      )
      .id('createdelightcore:fan_freezing/fluix_smart_cable');
  });
  run(['ae2:fluix_smart_dense_cable'], () => {
    event.recipes.create_dragons_plus
      .freezing(
        'ae2:fluix_smart_dense_cable',
        Ingredient.of('#ae2:smart_dense_cable').subtract('ae2:fluix_smart_dense_cable')
      )
      .id('createdelightcore:fan_freezing/smart_dense_cable');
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
  add('ae2:inscriber_presses', [
    'ae2omnicells:omni_link_print_press',
    'ae2omnicells:complex_link_print_press',
    'ae2omnicells:multidimensional_expansion_print_press',
    'megacells:accumulation_processor_press',
  ]);
  add('create:upright_on_belt', [
    'ae2:small_quartz_bud',
    'ae2:medium_quartz_bud',
    'ae2:large_quartz_bud',
    'ae2:quartz_cluster',
  ]);
  add('createdelightcore:quartz_glass', ['ae2:quartz_glass']);
  add('createdelightcore:quartz_vibrant_glass', ['ae2:quartz_vibrant_glass']);
  add('createdelightcore:glowstone', ['minecraft:glowstone_dust']);
  add('createdelightcore:sky_stone', ['ae2:sky_dust']);
  add('createdelightcore:redstone', ['minecraft:redstone']);
  add('ae2:growth_acceleratable', [
    'farmersrespite:tea_bush',
    'farmersrespite:small_tea_bush',
    'youkaishomecoming:tea',
    'neapolitan:vanilla_vine',
    'neapolitan:strawberry_bush',
    'neapolitan:small_banana_frond',
    'neapolitan:banana_frond',
    'neapolitan:large_banana_frond',
    'neapolitan:mint',
    'farmersdelight:brown_mushroom_colony',
    'farmersdelight:red_mushroom_colony',
    'mynethersdelight:crimson_fungus_colony',
    'mynethersdelight:warped_fungus_colony',
    'collectorsreap:portobello_colony',
    'minecraft:brown_mushroom',
    'minecraft:red_mushroom',
    'collectorsreap:portobello',
    'minecraft:crimson_fungus',
    'minecraft:warped_fungus',
    'mynethersdelight:powdery_cannon',
    'mynethersdelight:bullet_pepper',
  ]);
  add('createdelightcore:spent_liquor', ['createdelightcore:spent_liquor']);
});
