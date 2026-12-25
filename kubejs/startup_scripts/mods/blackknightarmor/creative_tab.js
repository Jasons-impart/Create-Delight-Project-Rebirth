// priority: 800
// 由 CDR 创造标签移植
try {
  StartupEvents.modifyCreativeTab('blackknightarmor:black_knight_tab', (e) => {
    const add = (arr) =>
      global.cdTabAdd(
        e,
        arr.filter((i) => global.itemStackExists(i))
      );
    add(['blackknightarmor:knight_upgrade_smithing_template']);
  });
} catch (err) {
  console.warn('[创造标签跳过] ' + err);
}
