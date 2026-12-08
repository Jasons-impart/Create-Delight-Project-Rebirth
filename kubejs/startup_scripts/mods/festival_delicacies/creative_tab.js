// priority: 800
// 由 CDR 创造标签移植
try {
  StartupEvents.modifyCreativeTab('festival_delicacies:festival_delicacies', (e) => {
    const add = (arr) =>
      global.cdTabAdd(
        e,
        arr.filter((i) => global.itemStackExists(i))
      );
    add(['createdelightcore:adzuki_beans_seed', 'createdelightcore:artemisia_argyi_seed']);
    global.cdTabRemove(e, [
      Item.of('festival_delicacies:boiled_dumpling'),
      Item.of('festival_delicacies:steamed_dumpling'),
      Item.of('festival_delicacies:steamed_dumpling'),
      'festival_delicacies:wonton',
    ]);
  });
} catch (err) {
  console.warn('[创造标签跳过] ' + err);
}
