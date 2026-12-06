// priority: 900
// 由 CDR main 自动提取的增量（Dungeons Delight）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['dungeonsdelight:bloody_mary', 'dungeonsdelight:gritty_flesh'], () => {
    e.recipes.dungeonsdelight
      .monster_cooking(
        'dungeonsdelight:bloody_mary',
        [
          'dungeonsdelight:gritty_flesh',
          'dungeonsdelight:gritty_flesh',
          '#createdelightcore:silverfish_meat',
          '#c:crops/cabbage',
        ],
        200,
        1.0,
        'drinks'
      )
      .id('dungeonsdelight:monster_cooking/drinks/bloody_mary');
  });
  run(['dungeonsdelight:silverfish_fried_rice', 'minecraft:carrot', 'farmersdelight:rice'], () => {
    e.recipes.dungeonsdelight
      .monster_cooking(
        'dungeonsdelight:silverfish_fried_rice',
        [
          '#createdelightcore:silverfish_meat',
          'minecraft:carrot',
          '#c:crops/cabbage',
          'farmersdelight:rice',
          '#c:cooked_eggs',
        ],
        200,
        1.0,
        'meals'
      )
      .id('dungeonsdelight:monster_cooking/meals/silverfish_fried_rice');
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
  add('dungeonsdelight:raw_ghast', ['mynethersdelight:ghasmati', 'mynethersdelight:ghasta']);
  add('createdelightcore:silverfish_meat', [
    'dungeonsdelight:silverfish_abdomen',
    'minersdelight:silverfish_eggs',
  ]);
});
