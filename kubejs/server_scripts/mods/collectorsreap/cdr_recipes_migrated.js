// priority: 900
// 由 CDR main 自动提取的增量（Collectors Reap）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  add('c:crab_leg', ['collectorsreap:chieftain_leg']);
  add('c:shrimps', ['collectorsreap:tiger_prawn', 'collectorsreap:cooked_tiger_prawn']);
  add('c:crab_meat', ['collectorsreap:chieftain_claw', 'collectorsreap:chieftain_leg']);
  add('minecraft:mineable/shovel', ['collectorsreap:lucuma_ice_cream_block']);
});
