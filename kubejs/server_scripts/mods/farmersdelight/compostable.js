ServerEvents.compostableRecipes((e) => {
  let compostables = [
    ['createdelightcore:adzuki_beans_seed', 0.3],
    ['festival_delicacies:eggplant_seeds', 0.3],
    ['dumplings_delight:chinese_cabbage_seeds', 0.3],
    ['festival_delicacies:garlic_chive_seeds', 0.3],
    ['festival_delicacies:fennel_seeds', 0.3],
    ['createdelightcore:artemisia_argyi_seed', 0.3],
    ['createdelightcore:graycotton_seed', 0.3],
    ['dumplings_delight:chinese_cabbage', 0.65],
    ['festival_delicacies:garlic_chive', 0.65],
    ['festival_delicacies:fennel', 0.65],
    ['festival_delicacies:eggplant', 0.65],
    ['festival_delicacies:mugwort', 0.5],
    ['festival_delicacies:garlic', 0.5],
    ['dumplings_delight:greenonion', 0.5],
    ['dumplings_delight:chinese_cabbage_leaf', 0.5],
    ['festival_delicacies:jujube', 0.5],
    ['culturaldelights:corn_cob', 0.3],
    ['culturaldelights:eggplant', 0.3],
    ['createcafe:cassava_root', 0.3],
  ];
  compostables.forEach((compostable) => {
    // 1.21 里部分 CDR 时期的物品已改名/移除，不存在的 id 会直接抛错
    try {
      if (!BuiltInRegistries.ITEM.containsKey(String(compostable[0]))) return;
    } catch (err) {
      return;
    }
    e.add(compostable[0], compostable[1]);
  });
});
