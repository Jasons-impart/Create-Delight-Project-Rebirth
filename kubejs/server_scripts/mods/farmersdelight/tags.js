if (global.hasMod('farmersdelight')) {
  ServerEvents.tags('item', (event) => {
    const existingItems = (ids) => ids.filter((id) => id.startsWith('#') || global.itemExists(id));
    const addTags = (tags, ids) => {
      const items = existingItems(ids);

      tags.forEach((tag) => event.add(tag, items));
    };

    addTags(['c:popcorn', 'c:popcorn'], ['corn_delight:caramel_popcorn']);
    addTags(['neapolitan:vanilla'], ['neapolitan:dried_vanilla_pods']);
    addTags(
      ['createdelightcore:cabbage_leaves'],
      ['dumplings_delight:chinese_cabbage_leaf', 'farmersdelight:cabbage_leaf']
    );
    addTags(
      ['c:salad_ingredients/cabbage', 'c:salad_ingredients/cabbage'],
      ['dumplings_delight:chinese_cabbage', 'dumplings_delight:chinese_cabbage_leaf']
    );
    addTags(
      [
        'c:vegetables/cabbage',
        'c:vegetables/cabbage',
        'c:crops/cabbage',
        'c:crops/cabbage',
      ],
      ['dumplings_delight:chinese_cabbage', 'dumplings_delight:chinese_cabbage_leaf']
    );
    addTags(
      [
        'c:vegetables/eggplant',
        'c:vegetables/eggplant',
        'c:crops/eggplant',
        'c:crops/eggplant',
      ],
      ['culturaldelights:eggplant', 'culturaldelights:cut_eggplant', 'dumplings_delight:eggplant']
    );
    addTags(
      ['c:foods/raw_meat', 'c:meat/raw'],
      [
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
        'casualnessdelight:raw_donkey_meat',
        'luncheonmeatsdelight:minced_pork',
        'minersdelight:arthropod',
      ]
    );
    addTags(
      ['c:ground_meat/raw', 'c:meat/processed/raw'],
      [
        '#c:ground_meat/raw/beef',
        '#c:ground_meat/raw/pork',
        '#c:ground_meat/raw/chicken',
        '#c:ground_meat/raw/rabbit',
        '#c:ground_meat/raw/lamb',
        '#c:ground_meat/raw/goat',
      ]
    );
    addTags(
      ['c:ground_meat/raw/beef', 'c:meat/processed/raw/beef'],
      [
        'alexsdelight:bison_mince',
        'farmersdelight:minced_beef',
        'butchercraft:beef_scraps',
        'butchercraft:ground_beef',
        'butchercraft:cubed_beef',
        'butchercraft:beef_stewmeat',
      ]
    );
    addTags(
      ['c:ground_meat/raw/pork', 'c:meat/processed/raw/pork'],
      [
        'butchercraft:pork_scraps',
        'butchercraft:ground_pork',
        'butchercraft:cubed_pork',
        'butchercraft:pork_stewmeat',
        'farmersdelight:bacon',
        'luncheonmeatsdelight:minced_pork',
      ]
    );
    addTags(
      ['c:ground_meat/raw/chicken', 'c:meat/processed/raw/chicken'],
      [
        'farmersdelight:chicken_cuts',
        'butchercraft:chicken_scraps',
        'butchercraft:ground_chicken',
        'butchercraft:cubed_chicken',
        'butchercraft:chicken_stewmeat',
      ]
    );
    addTags(
      ['c:ground_meat/raw/rabbit', 'c:meat/processed/raw/rabbit'],
      [
        'butchercraft:rabbit_scraps',
        'butchercraft:ground_rabbit',
        'butchercraft:cubed_rabbit',
        'butchercraft:rabbit_stewmeat',
      ]
    );
    addTags(
      ['c:ground_meat/raw/lamb', 'c:meat/processed/raw/lamb'],
      [
        'butchercraft:lamb_scraps',
        'butchercraft:ground_lamb',
        'butchercraft:cubed_lamb',
        'butchercraft:lamb_stewmeat',
      ]
    );
    addTags(
      ['c:ground_meat/raw/goat', 'c:meat/processed/raw/goat'],
      [
        'butchercraft:goat_scraps',
        'butchercraft:ground_goat',
        'butchercraft:cubed_goat',
        'butchercraft:goat_stewmeat',
      ]
    );
    addTags(
      ['c:foods/cooked_beef', 'c:beef/cooked'],
      ['minecraft:cooked_beef', 'farmersdelight:beef_patty']
    );
    addTags(['c:milk/milk_bottle', 'c:milk/milk_bottle'], ['vintagedelight:nut_milk_bottle']);
    addTags(['c:cheese', 'c:cheese'], ['trailandtales_delight:cheese_slice']);
    addTags(
      [
        'c:crops/cucumber',
        'c:vegetables/cucumber',
        'c:crops/cucumber',
        'c:vegetables/cucumber',
      ],
      ['vintagedelight:cucumber', 'culturaldelights:cut_cucumber']
    );
    addTags(
      ['c:pickles', 'c:pickle'],
      ['culturaldelights:pickle', 'culturaldelights:cut_pickle']
    );
    addTags(['c:seeds/corn', 'c:seeds/corn'], ['culturaldelights:corn_kernels']);
    addTags(
      ['c:foods/sausage', 'c:sausage/raw'],
      ['ratatouille:raw_sausage', 'butchercraft:blood_sausage', 'dungeonsdelight:snifferwurst']
    );
    addTags(
      ['c:foods/cooked_sausage', 'c:sausage/cooked'],
      [
        'ratatouille:sausage',
        'createdelightcore:salami',
        'butchercraft:cooked_blood_sausage',
        'dungeonsdelight:cooked_snifferwurst',
      ]
    );
    addTags(['mynethersdelight:curry_meats'], ['ratatouille:raw_sausage']);
    addTags(['mynethersdelight:hot_spice'], ['vintagedelight:ghost_pepper']);

    event.remove('c:vegetables/ghost_pepper', existingItems(['vintagedelight:ghost_pepper']));
    event.remove('c:vegetables/ghost_pepper', existingItems(['vintagedelight:ghost_pepper']));
  });
}
