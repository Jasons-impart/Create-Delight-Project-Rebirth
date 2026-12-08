// Tetra 材料“苍钢针”的物品载体。
// Tetra 7 已移除 module/modles/pale_steel_needle 贴图，改用 forged_bolt 占位，
// 名称走 lang 的 item.tetra.pale_steel_needle，不再用 displayName 直出英文原名。
StartupEvents.registry('item', (event) => {
  event
    .create('tetra:pale_steel_needle')
    .maxStackSize(64)
    .texture('tetra:item/forged_bolt')
    .translationKey('item.tetra.pale_steel_needle');
});
