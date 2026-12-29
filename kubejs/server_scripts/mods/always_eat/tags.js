// priority: -10
(() => {
  if (!global.hasMod('always_eat') || !global.hasMod('vintagedelight')) return;

  ServerEvents.tags('item', (e) => {
    e.add(
      'always_eat:blacklist',
      [
        'vintagedelight:apple_sauce_mason_jar',
        'vintagedelight:sweet_berry_mason_jar',
        'vintagedelight:glow_berry_mason_jar',
        'vintagedelight:gearo_berry_mason_jar',
        'vintagedelight:honey_mason_jar',
        'vintagedelight:pepper_jam_mason_jar',
        'vintagedelight:relish_mason_jar',
        'vintagedelight:nut_mash_mason_jar',
        'vintagedelight:vinegar_mason_jar',
      ].filter((id) => global.itemExists(id))
    );
    // Fruits Delight jams are placeable JamBottleBlock/FDBlockItem blocks; cover all 22 jams,
    // including the 3 unified-away Vintage Delight mason jar targets.
    if (global.hasMod('fruitsdelight')) {
      e.add('always_eat:blacklist', '#fruitsdelight:jam');
    }
  });
})();
