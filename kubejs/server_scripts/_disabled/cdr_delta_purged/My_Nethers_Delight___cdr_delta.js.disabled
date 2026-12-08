// priority: 900
// 由 CDR main 自动提取的增量（My Nethers Delight）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['mynethersdelight:boiled_egg'], () => {
    e.recipes.farmersdelight
      .cooking('#c:eggs', 'mynethersdelight:boiled_egg', 1.0, 200)
      .id('createdelightcore:boiled_egg_from_campfire_cooking');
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
  add('mynethersdelight:ghast_meats', [
    'dungeonsdelight:ghast_tentacle',
    'dungeonsdelight:ghast_calamari',
  ]);
  add('c:vines/nether', [
    'minecraft:weeping_vines',
    'minecraft:twisting_vines',
    'netherexp:weeping_ivy',
    'netherexp:twisting_ivy',
  ]);
});
