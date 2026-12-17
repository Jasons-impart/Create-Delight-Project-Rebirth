StartupEvents.modifyCreativeTab('minecraft:food_and_drinks', (e) => {
  global.cdTabRemove(e, [
    'farmersrespite:coffee',
    'farmersrespite:long_coffee',
    'farmersrespite:strong_coffee',
  ]);
});
StartupEvents.modifyCreativeTab('minecraft:ingredients', (e) => {
  global.cdTabRemove(e, [
    'dreadsteel:dreadsteel_ingot',
    'dreadsteel:kit_default',
    'dreadsteel:kit_white',
    'dreadsteel:kit_black',
    'dreadsteel:kit_bronze',
  ]);
});
StartupEvents.modifyCreativeTab('minecraft:redstone_blocks', (e) => {
  global.cdTabRemove(e, ['mbd2:mbd_gadgets']);
});
StartupEvents.modifyCreativeTab('minecraft:functional_blocks', (e) => {
  global.cdTabRemove(e, ['quark:iron_ladder']);
});
