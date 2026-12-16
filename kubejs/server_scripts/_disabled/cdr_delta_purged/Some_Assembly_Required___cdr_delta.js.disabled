// priority: 900
// 由 CDR main 自动提取的增量（Some Assembly Required）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['minecraft:bread'], () => {
    e.recipes.create
      .cutting('2x someassemblyrequired:bread_slice', 'minecraft:bread')
      .id('createdelightcore:cutting/create/bread_slice');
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
  add('c:vegetables/tomato', ['someassemblyrequired:tomato_slices']);
  add('c:vegetables/onion', ['someassemblyrequired:sliced_onion']);
  add('c:vegetables/tomato', ['someassemblyrequired:tomato_slices']);
  add('c:vegetables/beetroot', ['someassemblyrequired:chopped_beetroot']);
  add('c:vegetables/onion', ['someassemblyrequired:sliced_onion']);
  add('c:vegetables/carrots', ['someassemblyrequired:chopped_carrot']);
  add('c:fermentable', ['someassemblyrequired:tomato_slices', 'someassemblyrequired:sliced_onion']);
  add('festival_delicacies:onion', ['someassemblyrequired:sliced_onion']);
});
