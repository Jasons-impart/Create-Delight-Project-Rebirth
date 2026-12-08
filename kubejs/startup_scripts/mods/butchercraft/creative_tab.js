StartupEvents.modifyCreativeTab('butchercraft:items', (e) => {
  global.cdTabRemove(e, [
    'butchercraft:sausage_block_item',
    'butchercraft:cooked_sausage_block_item',
    'butchercraft:sausage_linked',
    'butchercraft:sausage',
    'butchercraft:cooked_sausage',
  ]);
});
