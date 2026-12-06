//糖果洞穴
StartupEvents.modifyCreativeTab('alexscavesup:candy_cavity', (e) => {
  global.cdTabRemove(e, ['alexscavesup:hot_chocolate_bottle']);
});
StartupEvents.modifyCreativeTab('alexscavesup:toxic_caves', (e) => {
  global.cdTabRemove(e, ['alexscavesup:nuclear_furnace_component']);
});
