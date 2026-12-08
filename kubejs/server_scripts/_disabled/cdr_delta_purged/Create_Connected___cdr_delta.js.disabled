// priority: 900
// 由 CDR main 自动提取的增量（Create Connected）。每条配方都做存在性守卫，缺物品时静默跳过。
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
      'create_connected:fan_freezing_catalyst',
      'create_connected:empty_fan_catalyst',
      'minecraft:powder_snow_bucket',
    ],
    () => {
      e.recipes.create.item_application('create_connected:fan_freezing_catalyst', [
        'create_connected:empty_fan_catalyst',
        'minecraft:powder_snow_bucket',
      ]);
    }
  );
  run(['create_connected:empty_fan_catalyst', 'create_connected:fan_freezing_catalyst'], () => {
    e.recipes.kubejs.shapeless(
      'create_connected:empty_fan_catalyst',
      'create_connected:fan_freezing_catalyst'
    );
  });
});
