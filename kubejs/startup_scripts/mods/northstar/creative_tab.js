// priority: 800
// 由 CDR 创造标签移植
try {
  StartupEvents.modifyCreativeTab('northstar:northstar_items', (e) => {
    const add = (arr) =>
      global.cdTabAdd(
        e,
        arr.filter((i) => global.itemStackExists(i))
      );
    global.cdTabRemove(e, [
      'northstar:vanilla_ice_cream',
      'northstar:chocolate_ice_cream',
      'northstar:strawberry_ice_cream',
      'northstar:raw_ice_cream_cone',
      'northstar:ice_cream_cone',
      'northstar:hydrocarbon_bucket',
      'northstar:solar_panel',
      'northstar:circuit_engraver',
      'northstar:electrolysis_machine',
      '/^northstar:.*_ice_cream_bucket$/',
      // 月球钛矿生成已禁用，避免创造标签和物品列表继续展示。
      'northstar:moon_titanium_ore',
      'northstar:moon_deep_titanium_ore',
    ]);
    add([
      'createdelightcore:folded_mapping_satellite',
      'createdelightcore:satellite_navigation_data_card',
    ]);
  });
} catch (err) {
  console.warn('[创造标签跳过] ' + err);
}
