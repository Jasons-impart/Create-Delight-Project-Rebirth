// priority: 800
// 由 CDR 创造标签移植
try {
  StartupEvents.modifyCreativeTab('the_bumblezone:main_tab', (e) => {
    const add = (arr) =>
      global.cdTabAdd(
        e,
        arr.filter((i) => global.itemStackExists(i))
      );
    add(['createdelightcore:unactivated_crystalline_flower']);
  });
} catch (err) {
  console.warn('[创造标签跳过] ' + err);
}
