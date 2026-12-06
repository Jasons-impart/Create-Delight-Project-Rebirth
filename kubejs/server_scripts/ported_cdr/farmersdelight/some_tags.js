ServerEvents.tags('item', (e) => {
  // 爆米花
  e.add('c:popcorn', ['corn_delight:caramel_popcorn']);
  // 香草标签
  e.add('neapolitan:vanilla', ['neapolitan:dried_vanilla_pods']);
  // 白菜兼容
  e.add('c:salad_ingredients/cabbage', [
    'dumplings_delight:chinese_cabbage',
    'dumplings_delight:chinese_cabbage_leaf',
  ]);
  e.add('c:vegetables/cabbage', [
    'dumplings_delight:chinese_cabbage',
    'dumplings_delight:chinese_cabbage_leaf',
  ]);
  e.add('c:crops/cabbage', [
    'dumplings_delight:chinese_cabbage',
    'dumplings_delight:chinese_cabbage_leaf',
  ]);
  e.add('createdelightcore:cabbage_leaves', [
    'dumplings_delight:chinese_cabbage_leaf',
    'farmersdelight:cabbage_leaf',
  ]);
  // 茄子兼容
  e.add('culturaldelights:all_eggplants', ['festival_delicacies:eggplant']);
  e.add('culturaldelights:regular_eggplants', ['festival_delicacies:eggplant']);
  e.add('c:vegetables/eggplant', [
    'culturaldelights:eggplant',
    'culturaldelights:cut_eggplant',
  ]);
  e.add('c:crops/eggplant', ['culturaldelights:eggplant', 'culturaldelights:cut_eggplant']);
  // 肉类标签
  e.add('c:meat/raw', [
    'farmersdelight:chicken_cuts',
    'farmersdelight:mutton_chops',
    'mynethersdelight:hoglin_loin',
    'minecraft:beef',
    'minecraft:mutton',
    'minecraft:chicken',
    'minecraft:rabbit',
    'alexsdelight:bison_mince',
    'alexsmobsup:kangaroo_meat',
    'alexsdelight:kangaroo_shank',
    'alexsdelight:loose_moose_rib',
    'alexsdelight:raw_bunfungus_drumstick',
    'alexsdelight:raw_bison',
    'alexsdelight:raw_bunfungus',
    'farmersdelight:minced_beef',
    'silentsdelight:warden_heart',
    'silentsdelight:minced_warden_heart',
    'silentsdelight:minced_warden_heart',
    'casualnessdelight:raw_donkey_meat',
    'luncheonmeatsdelight:minced_pork',
    'minersdelight:arthropod',
  ]);
  e.add('c:meat/processed/raw', [
    '#c:meat/processed/raw/beef',
    '#c:meat/processed/raw/pork',
    '#c:meat/processed/raw/chicken',
    '#c:meat/processed/raw/rabbit',
    '#c:meat/processed/raw/lamb',
    '#c:meat/processed/raw/goat',
  ]);
  e.add('c:meat/processed/raw/beef', [
    'alexsdelight:bison_mince',
    'farmersdelight:minced_beef',
    'butchercraft:beef_scraps',
    'butchercraft:ground_beef',
    'butchercraft:cubed_beef',
    'butchercraft:beef_stewmeat',
  ]);
  e.add('c:meat/processed/raw/pork', [
    'butchercraft:pork_scraps',
    'butchercraft:ground_pork',
    'butchercraft:cubed_pork',
    'butchercraft:pork_stewmeat',
    'farmersdelight:bacon',
    'luncheonmeatsdelight:minced_pork',
  ]);
  e.add('c:meat/processed/raw/chicken', [
    'farmersdelight:chicken_cuts',
    'butchercraft:chicken_scraps',
    'butchercraft:ground_chicken',
    'butchercraft:cubed_chicken',
    'butchercraft:chicken_stewmeat',
  ]);
  e.add('c:meat/processed/raw/rabbit', [
    'butchercraft:rabbit_scraps',
    'butchercraft:ground_rabbit',
    'butchercraft:cubed_rabbit',
    'butchercraft:rabbit_stewmeat',
  ]);
  e.add('c:meat/processed/raw/lamb', [
    'butchercraft:lamb_scraps',
    'butchercraft:ground_lamb',
    'butchercraft:cubed_lamb',
    'butchercraft:lamb_stewmeat',
  ]);
  e.add('c:meat/processed/raw/goat', [
    'butchercraft:goat_scraps',
    'butchercraft:ground_goat',
    'butchercraft:cubed_goat',
    'butchercraft:goat_stewmeat',
  ]);
  e.add('mynethersdelight:curry_meats', ['ratatouille:raw_sausage']);
  e.add('c:beef/cooked', ['minecraft:cooked_beef', 'farmersdelight:beef_patty']);
  // 奶类标签
  e.add('c:milk/milk_bottle', ['vintagedelight:nut_milk_bottle']);
  // 奶酪
  e.add('c:cheese', ['trailandtales_delight:cheese_slice']);
  // 黄瓜
  e.add('culturaldelights:cucumbers', ['vintagedelight:cucumber']);
  e.add('c:crops', ['vintagedelight:cucumber']);
  e.add('c:vegetables/cucumber', ['culturaldelights:cut_cucumber']);
  e.add('c:cucumber', ['culturaldelights:cut_cucumber']);
  e.add('c:pickle', ['culturaldelights:pickle', 'culturaldelights:cut_pickle']);
  e.add('c:seeds/corn', ['culturaldelights:corn_kernels']);
  e.add('c:crops', ['kinetic_pixel:graycotton']);
  e.add('c:crops/graycotton', ['kinetic_pixel:graycotton']);
  e.add('c:seeds', ['createdelightcore:graycotton_seed']);
  e.add('c:seeds/graycotton', ['createdelightcore:graycotton_seed']);
  // 香肠
  e.add('c:sausage/cooked', [
    'ratatouille:sausage',
    'createdelightcore:salami',
    'butchercraft:cooked_blood_sausage',
    'dungeonsdelight:cooked_snifferwurst',
  ]);
  e.add('c:sausage/raw', [
    'ratatouille:raw_sausage',
    'butchercraft:blood_sausage',
    'dungeonsdelight:snifferwurst',
  ]);
  e.remove('c:vegetables/ghost_pepper', ['vintagedelight:ghost_pepper']);
  e.add('mynethersdelight:hot_spice', ['vintagedelight:ghost_pepper']);
  e.removeAllTagsFrom([
    'mynethersdelight:hoglin_sausage',
    'butchercraft:sausage',
    'butchercraft:cooked_sausage',
    'corn_delight:corn',
    'corn_delight:tortilla',
    'refurbished_furniture:knife',
    'corn_delight:popcorn',
  ]);
});
