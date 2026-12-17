// priority: 900
// 由 CDR main 自动提取的增量（Alex's Mobs）。每条配方都做存在性守卫，缺物品时静默跳过。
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
    ['alexsmobsup:kangaroo_burger', 'someassemblyrequired:burger_bun', 'minecraft:carrot'],
    () => {
      e.recipes.kubejs
        .shapeless('alexsmobsup:kangaroo_burger', [
          'someassemblyrequired:burger_bun',
          '2x #alexsdelight:cooked_kangaroo',
          '#c:salad_ingredients/cabbage',
          'minecraft:carrot',
        ])
        .id('createdelightcore:kangaroo_burger');
    }
  );
});
