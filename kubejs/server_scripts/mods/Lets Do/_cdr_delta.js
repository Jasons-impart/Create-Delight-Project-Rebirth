// priority: 900
// 由 CDR main 自动提取的增量（Lets Do）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  add('c:fruits/grape', [
    'vinery:red_grape',
    'vinery:white_grape',
    'vinery:savanna_grapes_red',
    'vinery:savanna_grapes_white',
    'vinery:taiga_grapes_red',
    'vinery:taiga_grapes_white',
    'vinery:jungle_grapes_red',
    'vinery:jungle_grapes_white',
    'nethervinery:warped_grape',
    'nethervinery:crimson_grape',
  ]);
  add('c:fruits/cherry', ['vinery:cherry']);
});
