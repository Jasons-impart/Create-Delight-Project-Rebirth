// priority: 900
// 由 CDR main 自动提取的增量（Vinery）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['minecraft:apple'], () => {
    e.recipes.create.pressing('2x vinery:apple_mash', 'minecraft:apple');
  });
  run(['createdelightcore:apple_juice', 'vinery:apple_mash'], () => {
    e.recipes.create.compacting(
      Fluid.of('createdelightcore:apple_juice', 250),
      'vinery:apple_mash'
    );
  });
  run(['vinery:apple_juice', 'vinery:wine_bottle', 'createdelightcore:apple_juice'], () => {
    e.recipes.create.filling('vinery:apple_juice', [
      'vinery:wine_bottle',
      Fluid.of('createdelightcore:apple_juice', 250),
    ]);
  });
  run(['vinery:wine_bottle', 'createdelightcore:apple_juice', 'vinery:apple_juice'], () => {
    e.recipes.create.emptying(
      ['vinery:wine_bottle', Fluid.of('createdelightcore:apple_juice', 250)],
      'vinery:apple_juice'
    );
  });
  run(['nethervinery:warped_grape_crate'], () => {
    e.recipes.kubejs.shapeless('9x nethervinery:warped_grape', 'nethervinery:warped_grape_crate');
  });
  run(['nethervinery:crimson_grape_crate'], () => {
    e.recipes.kubejs.shapeless('9x nethervinery:crimson_grape', 'nethervinery:crimson_grape_crate');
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
  add('vinery:grapevine_pot', [
    'vinery:grapevine_pot',
    'nethervinery:crimson_grapevine_pot',
    'nethervinery:warped_grapevine_pot',
  ]);
});
