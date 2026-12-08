// tetra:pale_steel_needle 的物品本体由 91_quest_missing_items.js 统一注册（含贴图与翻译键），
// 这里只补创造物品栏，不要再注册同一个 item id，否则启动会报 Duplicate key。
if (global.hasMod('tetra')) {
  StartupEvents.registry('creative_mode_tab', (event) => {
    event
      .create('meng:createdelight_tetra_module')
      .translationKey('item_group.meng.createdelight_tetra_module')
      .icon(() => Item.of('tetra:pale_steel_needle'))
      .content(() => ['tetra:pale_steel_needle']);
  });
}
