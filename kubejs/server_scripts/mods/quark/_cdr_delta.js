// priority: 900
// 由 CDR main 自动提取的增量（Quark）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['create_enchantment_industry:experience', 'quark:ancient_fruit'], () => {
    e.recipes.create.mixing(
      Fluid.of('create_enchantment_industry:experience', 10),
      'quark:ancient_fruit'
    );
  });
});
