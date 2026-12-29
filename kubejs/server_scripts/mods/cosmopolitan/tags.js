if (global.hasMod('cosmopolitan')) {
  if (global.hasMod('createdelightcore')) {
    ServerEvents.tags('fluid', (event) => {
      event.add('forge:milk', '#c:milk');
    });
  }

  ServerEvents.tags('block', (event) => {
    const existingBlocks = (ids) => ids.filter((id) => global.blockExists(id));

    event.add(
      'cosmopolitan:cooling_sources',
      existingBlocks([
        'ratatouille:frozen_block',
        'iceandfire:dragonscale_blue',
        'cmr:snowman_cooler',
        'brewinandchewin:ice_crate',
      ])
    );
  });

  ServerEvents.tags('item', (event) => {
    const existingItems = (ids) => ids.filter((id) => global.itemExists(id));
    const cookieList = existingItems([
      'minecraft:cookie',
      'ends_delight:chorus_cookie',
      'farmersdelight:sweet_berry_cookie',
      'farmersdelight:honey_cookie',
      'farmersrespite:green_tea_cookie',
      'fruitsdelight:persimmon_cookie',
      'fruitsdelight:lemon_cookie',
      'fruitsdelight:cranberry_cookie',
      'fruitsdelight:bayberry_cookie',
      'vintagedelight:oatmeal_cookie',
      'collectorsreap:lime_cookie',
      'cavedelight:star_cookie',
      'minersdelight:bat_cookie',
      'cosmopolitan:arbutus_berry_cookie',
      'cosmopolitan:birch_cookie',
      'cosmopolitan:howling_cookie',
      'cosmopolitan:molasses_cookie',
      'cosmopolitan:paw_cookie',
      'cosmopolitan:herbal_cookie',
    ]);

    event.add(
      'cosmopolitan:carotene_sources',
      existingItems(['createdelightcore:enchanted_golden_carrot', 'create_bic_bit:stamppot_bowl'])
    );
    event.add('c:cookies', cookieList);
    event.add('forge:cookies', cookieList);
    event.add('c:crops/wheat', existingItems(['minecraft:wheat']));
    event.add('c:crops/beetroot', existingItems(['minecraft:beetroot']));
    event.removeAllTagsFrom(['cosmopolitan:sugarcane_pieces']);
  });
}
