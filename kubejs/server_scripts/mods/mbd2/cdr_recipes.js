// priority: 900
// CDR 增量（mbd2）：仅保留 mbd2.js 未覆盖的存储总线互换配方。
// 原文件中的 forge_steel_fan / dragon_steel_fan / life_matter_injector /
// supply_commission_table / order_requester / order_board / order_submission_port
// 已由 mbd2.js 与 createdelightcore/cdr_recipes.js 完整定义，此处删除以避免重复 id。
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

  run(['createdelightcore:andesite_export_bus', 'createdelightcore:andesite_import_bus'], () => {
    e.recipes.kubejs.shapeless(
      'createdelightcore:andesite_export_bus',
      'createdelightcore:andesite_import_bus'
    );
  });
  run(['createdelightcore:andesite_import_bus', 'createdelightcore:andesite_export_bus'], () => {
    e.recipes.kubejs.shapeless(
      'createdelightcore:andesite_import_bus',
      'createdelightcore:andesite_export_bus'
    );
  });
  run(['createdelightcore:steel_export_bus', 'createdelightcore:steel_import_bus'], () => {
    e.recipes.kubejs.shapeless(
      'createdelightcore:steel_export_bus',
      'createdelightcore:steel_import_bus'
    );
  });
  run(['createdelightcore:steel_import_bus', 'createdelightcore:steel_export_bus'], () => {
    e.recipes.kubejs.shapeless(
      'createdelightcore:steel_import_bus',
      'createdelightcore:steel_export_bus'
    );
  });
  run(
    ['createdelightcore:forged_steel_export_bus', 'createdelightcore:forged_steel_import_bus'],
    () => {
      e.recipes.kubejs.shapeless(
        'createdelightcore:forged_steel_export_bus',
        'createdelightcore:forged_steel_import_bus'
      );
    }
  );
  run(
    ['createdelightcore:forged_steel_import_bus', 'createdelightcore:forged_steel_export_bus'],
    () => {
      e.recipes.kubejs.shapeless(
        'createdelightcore:forged_steel_import_bus',
        'createdelightcore:forged_steel_export_bus'
      );
    }
  );
});
