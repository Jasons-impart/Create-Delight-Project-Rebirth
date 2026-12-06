ServerEvents.recipes((e) => {
  remove_recipes_output(e, ['dungeonsdelight:soft_serve_sniffer_egg']);
  remove_recipes_id(e, ['farmersdelight:cutting/sculk_mayo_block']);
  const { create, ratatouille } = e.recipes;
  create
    .filling('dungeonsdelight:soft_serve_sniffer_egg', [
      'trailandtales_delight:cooked_sniffer_egg_block',
      Fluid.of('cosmopolitan:adzuki_ice_cream', 1000),
    ])
    .id('createdelightcore:filling/soft_serve_sniffer_egg');
  cutting(e, 'dungeonsdelight:ghast_calamari', 'mynethersdelight:ghasta');
  threshing(
    e,
    'dungeonsdelight:gunk',
    [
      'dungeonsdelight:wormroot_tendrils',
      CreateItem.of('dungeonsdelight:wormroot_tendrils', 0.5),
      'farmersdelight:straw',
      CreateItem.of('2x minecraft:slime_ball', 0.4),
    ],
    400
  );
  ratatouille
    .squeezing('dungeonsdelight:snifferwurst', [
      'ratatouille:sausage_casing',
      Fluid.of('createdelightcore:slime', 250),
      'dungeonsdelight:sniffer_shank',
    ])
    .id('createdelightcore:monster_cooking/misc/snifferwurst');

  // 怪物烹饪配方（原为 kubejs/data/dungeonsdelight/recipes/monster_cooking/ 下的数据包配方）
  // 1.21 的 monster_cooking 没有 cookingtime；用 JSON 直写（字段取自 jar 内示例）
  e.custom({
    type: 'dungeonsdelight:monster_cooking',
    experience: 1.0,
    ingredients: [
      { item: 'dungeonsdelight:gritty_flesh' },
      { item: 'dungeonsdelight:gritty_flesh' },
      { tag: 'createdelightcore:silverfish_meat' },
      { tag: 'c:crops/cabbage' },
    ],
    recipe_book_tab: 'monster_drinks',
    result: { id: 'dungeonsdelight:bloody_mary', count: 1 },
  }).id('dungeonsdelight:monster_cooking/drinks/bloody_mary');
  e.custom({
    type: 'dungeonsdelight:monster_cooking',
    experience: 1.0,
    ingredients: [
      { tag: 'createdelightcore:silverfish_meat' },
      { item: 'minecraft:carrot' },
      { tag: 'c:crops/cabbage' },
      { item: 'farmersdelight:rice' },
      { tag: 'c:cooked_eggs' },
    ],
    recipe_book_tab: 'monster_meals',
    result: { id: 'dungeonsdelight:silverfish_fried_rice', count: 1 },
  }).id('dungeonsdelight:monster_cooking/meals/silverfish_fried_rice');
});
