// priority: 900
// 由 CDR main 自动提取的增量（Sophisticated Backpacks）。每条配方都做存在性守卫，缺物品时静默跳过。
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
      'sophisticatedbackpacks:diamond_backpack',
      'sophisticatedbackpacks:gold_backpack',
      'minecraft:diamond',
    ],
    () => {
      e.recipes.sophisticatedbackpacks.backpack_upgrade(
        'sophisticatedbackpacks:diamond_backpack',
        ['DDD', 'DBD', 'DDD'],
        {
          B: 'sophisticatedbackpacks:gold_backpack',
          D: 'minecraft:diamond',
        }
      );
    }
  );
});
