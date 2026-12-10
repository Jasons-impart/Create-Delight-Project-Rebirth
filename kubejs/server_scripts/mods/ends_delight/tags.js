if (global.hasMod('iceandfire')) {
  ServerEvents.tags('item', (event) => {
    event.add(
      'c:dragon_eggs',
      [
        'iceandfire:dragonegg_red',
        'iceandfire:dragonegg_bronze',
        'iceandfire:dragonegg_gray',
        'iceandfire:dragonegg_blue',
        'iceandfire:dragonegg_white',
        'iceandfire:dragonegg_sapphire',
        'iceandfire:dragonegg_green',
        'iceandfire:dragonegg_black',
        'iceandfire:dragonegg_electric',
        'iceandfire:dragonegg_copper',
        'iceandfire:dragonegg_amythest',
        'iceandfire:dragonegg_silver',
        'minecraft:dragon_egg',
      ].filter((id) => global.itemExists(id))
    );
  });
}

if (global.hasMod('ends_delight')) {
  ServerEvents.tags('item', (event) => {
    ['ends_delight:chorus_fruit_grain', 'minecraft:chorus_fruit']
      .filter((id) => global.itemExists(id))
      .forEach((item) => {
        event.add('c:chorus_fruits', item);
      });
  });
}
