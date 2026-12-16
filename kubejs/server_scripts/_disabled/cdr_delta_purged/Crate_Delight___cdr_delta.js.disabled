// priority: 900
// 由 CDR main 自动提取的增量（Crate Delight）。每条配方都做存在性守卫，缺物品时静默跳过。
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
      'createdelightcore:mechanic_grinding_wheel',
      'create:andesite_alloy',
      'create:shaft',
      'minecraft:grindstone',
    ],
    () => {
      e.recipes.kubejs.shaped('createdelightcore:mechanic_grinding_wheel', ['AAA', 'ACB', 'AAA'], {
        A: 'create:andesite_alloy',
        B: 'create:shaft',
        C: 'minecraft:grindstone',
      });
    }
  );
});
