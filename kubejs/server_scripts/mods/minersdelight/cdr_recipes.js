ServerEvents.recipes((e) => {
  const { farmersdelight, kubejs } = e.recipes;
  remove_recipes_id(e, [
    'minersdelight:string_from_gossypium',
    'minersdelight:baked_squid',
    'minersdelight:baked_squid_smoking',
    'minersdelight:baked_squid_campfire',
    'minersdelight:cutting/squid',
    'minersdelight:cutting/glow_squid',
    'minersdelight:baked_tentacles',
    'minersdelight:baked_tentacles_campfire',
    'minersdelight:baked_tentacles_smoking',
    'minersdelight:cutting/baked_squid',
    'minersdelight:vegan_hamburger',
  ]);
  const graycottonCut = cutting(e, 'minersdelight:gossypium', [
    'kinetic_pixel:graycotton',
    CreateItem.of('kinetic_pixel:graycotton', 0.25),
  ]);
  if (graycottonCut) graycottonCut.id('createdelightcore:cutting/graycotton_fd');
  kubejs
    .shapeless('minersdelight:vegan_hamburger', [
      'someassemblyrequired:burger_bun',
      'minersdelight:vegan_patty',
      '#c:salad_ingredients/cabbage',
      'farmersdelight:tomato',
      'farmersdelight:onion',
    ])
    .id('createdelightcore:vegan_hamburger');
});
