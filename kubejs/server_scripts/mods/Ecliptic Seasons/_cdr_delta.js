// priority: 900
// 由 CDR main 自动提取的增量（Ecliptic Seasons）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  add('eclipticseasons:crops/all_seasons', [
    'neapolitan:vanilla_pods',
    'minersdelight:cave_carrot',
    'alexscavesup:fiddlehead',
  ]);
  add('eclipticseasons:crops/spring_autumn', [
    'dumplings_delight:greenonion_seeds',
    'frycooks_delight:canola_seeds',
    'vintagedelight:cucumber_seeds',
    'festival_delicacies:eggplant_seeds',
    'culturaldelights:eggplant_seeds',
    'neapolitan:strawberry_pips',
    'createdelightcore:adzuki_beans_seed',
  ]);
  add('eclipticseasons:crops/spring_autumn_winter', ['dumplings_delight:chinese_cabbage_seeds']);
  add('eclipticseasons:crops/spring_summer_autumn', [
    'festival_delicacies:garlic_chive_seeds',
    'createdelightcore:artemisia_argyi_seed',
  ]);
  add('eclipticseasons:crops/spring_summer', [
    'vinery:savanna_grape_seeds_red',
    'vinery:savanna_grape_seeds_white',
    'neapolitan:mint_sprout',
  ]);
  add('eclipticseasons:crops/spring', [
    'vinery:jungle_grape_seeds_red',
    'vinery:jungle_grape_seeds_white',
  ]);
  add('eclipticseasons:crops/summer_autumn', [
    'vintagedelight:oat_seeds',
    'vintagedelight:ghost_pepper_seeds',
    'culturaldelights:avocado_pit',
    'vintagedelight:gearo_berry',
    'vinery:red_grape_seeds',
    'vinery:white_grape_seeds',
    'oceanic_delight:sea_grape',
  ]);
  add('eclipticseasons:crops/summer', [
    'festival_delicacies:fennel_seeds',
    'youkaishomecoming:mandrake_root',
  ]);
  add('eclipticseasons:crops/autumn', [
    'vintagedelight:peanut',
    'culturaldelights:corn_kernels',
    'vinery:taiga_grape_seeds_red',
    'vinery:taiga_grape_seeds_white',
    'neapolitan:banana_frond',
    'trailandtales_delight:lantern_fruit_seeds',
  ]);
  add('eclipticseasons:crops/autumn_winter', ['createcafe:cassava_seeds']);
  add('eclipticseasons:crops/winter', ['createcafe:coffee_beans']);
  add('eclipticseasons:crops/average_moist', [
    'frycooks_delight:canola_seeds',
    'collectorsreap:pomegranate_seeds',
    'culturaldelights:corn_kernels',
    'culturaldelights:eggplant_seeds',
    'vintagedelight:cucumber_seeds',
    'dumplings_delight:chinese_cabbage_seeds',
    'festival_delicacies:garlic',
    'dumplings_delight:greenonion_seeds',
    'festival_delicacies:eggplant_seeds',
    'festival_delicacies:fennel_seeds',
    'createdelightcore:artemisia_argyi_seed',
    'createdelightcore:adzuki_beans_seed',
    'fruitsdelight:pear_leaves',
    'fruitsdelight:pear_sapling',
    'fruitsdelight:hawberry_leaves',
    'fruitsdelight:hawberry_sapling',
    'fruitsdelight:lychee_leaves',
    'fruitsdelight:lychee_sapling',
    'fruitsdelight:orange_leaves',
    'fruitsdelight:orange_sapling',
    'fruitsdelight:apple_leaves',
    'fruitsdelight:apple_sapling',
    'fruitsdelight:kiwi_leaves',
    'fruitsdelight:kiwi_sapling',
    'fruitsdelight:cranberry',
    'neapolitan:mint_sprout',
    'vinery:red_grape_seeds',
    'vinery:white_grape_seeds',
    'vinery:dark_cherry_leaves',
    'farmersdelight:onion',
    'farmersdelight:cabbage_seeds',
    'festival_delicacies:garlic_chive_seeds',
    'fruitsdelight:fig_leaves',
    'fruitsdelight:fig_sapling',
    'fruitsdelight:blueberry_bush',
    'vintagedelight:peanut',
  ]);
  add('eclipticseasons:crops/moist_humid', [
    'collectorsreap:lime_seeds',
    'fruitsdelight:persimmon_leaves',
    'fruitsdelight:persimmon_sapling',
    'fruitsdelight:peach_leaves',
    'fruitsdelight:peach_sapling',
    'fruitsdelight:mangosteen_leaves',
    'fruitsdelight:mangosteen_sapling',
    'fruitsdelight:bayberry_leaves',
    'fruitsdelight:bayberry_sapling',
    'fruitsdelight:lemon_seeds',
    'fruitsdelight:lemon_tree',
    'neapolitan:strawberry_pips',
    'fruitsdelight:durian_leaves',
    'fruitsdelight:durian_sapling',
    'neapolitan:banana_frond',
    'oceanic_delight:sea_grape',
    'vinery:dark_cherry_sapling',
    'createcafe:coffee_beans',
    'minersdelight:cave_carrot',
    'alexscavesup:fiddlehead',
  ]);
  add('eclipticseasons:crops/average_humid', [
    'farmersrespite:tea_seeds',
    'youkaishomecoming:tea_seeds',
  ]);
  add('eclipticseasons:crops/dry_moist', [
    'vinery:taiga_grape_seeds_red',
    'vinery:taiga_grape_seeds_white',
    'neapolitan:vanilla_pods',
    'vintagedelight:ghost_pepper_seeds',
    'vinery:savanna_grape_seeds_red',
    'vinery:savanna_grape_seeds_white',
    'createcafe:cassava_seeds',
    'fruitsdelight:hamimelon_seeds',
    'vintagedelight:oat_seeds',
    'trailandtales_delight:lantern_fruit_seeds',
    'youkaishomecoming:soybean',
    'createdelightcore:graycotton_seed',
  ]);
  add('eclipticseasons:crops/dry_humid', [
    'fruitsdelight:mango_leaves',
    'fruitsdelight:mango_sapling',
    'vinery:jungle_grape_seeds_white',
    'vinery:jungle_grape_seeds_red',
    'youkaishomecoming:mandrake_root',
  ]);
  add('eclipticseasons:crops/arid_average', [
    'minecraft:crimson_fungus',
    'minecraft:warped_fungus',
    'mynethersdelight:crimson_fungus_colony',
    'mynethersdelight:warped_fungus_colony',
  ]);
});
