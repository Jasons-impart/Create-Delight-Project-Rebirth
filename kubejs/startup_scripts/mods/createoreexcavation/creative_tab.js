// priority: 800
// 由 CDR 创造标签移植
try {
  StartupEvents.modifyCreativeTab('createoreexcavation:create_ore_excavation', (e) => {
    const add = (arr) =>
      global.cdTabAdd(
        e,
        arr.filter((i) => global.itemStackExists(i))
      );
    add([
      'createdelightcore:prospector',
      'createdelightcore:prospector_core',
      'createdelightcore:overworld_metal_ore_cluster',
      'createdelightcore:overworld_noble_metal_ore_cluster',
      'createdelightcore:nether_ore_cluster',
      'createdelightcore:moon_ore_cluster',
      'createdelightcore:mars_ore_cluster',
      'createdelightcore:mars_gemstone_cluster',
      'createdelightcore:mercury_ore_cluster',
      'createdelightcore:venus_ore_cluster',
      'createdelightcore:glacio_ore_cluster',
    ]);
    global.cdTabRemove(e, ['createoreexcavation:vein_finder']);
  });
} catch (err) {
  console.warn('[创造标签跳过] ' + err);
}
