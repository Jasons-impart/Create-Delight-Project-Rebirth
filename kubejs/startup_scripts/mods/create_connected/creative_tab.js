// priority: 800
// 由 CDR 创造标签移植
try {
  StartupEvents.modifyCreativeTab('create_connected:main', (e) => {
    const add = (arr) =>
      global.cdTabAdd(
        e,
        arr.filter((i) => global.itemStackExists(i))
      );
    add(['create_connected:fan_freezing_catalyst']);
  });
} catch (err) {
  console.warn('[创造标签跳过] ' + err);
}
