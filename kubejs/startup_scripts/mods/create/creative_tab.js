// priority: 800
// 由 CDR 创造标签移植
try {
  StartupEvents.modifyCreativeTab('create:base', (e) => {
    const add = (arr) =>
      global.cdTabAdd(
        e,
        arr.filter((i) => global.itemStackExists(i))
      );
    add(['create:chocolate_bucket', 'create:honey_bucket']);
  });
} catch (err) {
  console.warn('[创造标签跳过] ' + err);
}
