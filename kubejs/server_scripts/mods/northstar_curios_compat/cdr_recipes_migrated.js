// priority: 900
// 由 CDR main 自动提取的增量（Northstar Curios Compat）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(
    [
      'minecraft:enchanted_book',
      'northstar_curios_compat:space_walk',
      'northstar:moon_stone',
      'minecraft:book',
      'northstar:iron_space_suit_boots',
    ],
    () => {
      e.recipes.kubejs
        .shaped(
          Item.of('minecraft:enchanted_book').enchant('northstar_curios_compat:space_walk', 1),
          ['AAA', 'ABA', 'ACA'],
          {
            A: 'northstar:moon_stone',
            B: 'minecraft:book',
            C: 'northstar:iron_space_suit_boots',
          }
        )
        .id('createdelightcore:space_walk_1');
    }
  );
  run(
    [
      'minecraft:enchanted_book',
      'northstar_curios_compat:space_walk',
      'northstar:mars_stone',
      'minecraft:book',
      'northstar:martian_steel_space_suit_boots',
    ],
    () => {
      e.recipes.kubejs
        .shaped(
          Item.of('minecraft:enchanted_book').enchant('northstar_curios_compat:space_walk', 2),
          ['AAA', 'ABA', 'ACA'],
          {
            A: 'northstar:mars_stone',
            B: 'minecraft:book',
            C: 'northstar:martian_steel_space_suit_boots',
          }
        )
        .id('createdelightcore:space_walk_2');
    }
  );
});
