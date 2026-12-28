if (global.hasMod('northstar')) {
  ServerEvents.tags('minecraft:worldgen/biome', (event) => {
    event.add('northstar:venus_biomes', [
      'northstar:venus_fungal_caverns',
      'northstar:venus_fungal_forest',
      'northstar:venus_lava_caves',
      'northstar:venus_sulfuric_caverns',
      'northstar:venusian_plains',
      'northstar:venusian_wastes',
    ]);
    event.add('northstar:mars_biomes', [
      'northstar:martian_crimsite_caverns',
      'northstar:martian_dunes',
      'northstar:martian_highlands',
      'northstar:martian_magmatic_caves',
      'northstar:martian_overgrown_caverns',
      'northstar:martian_peaks',
    ]);
    event.add('northstar:mercury_biomes', [
      'northstar:mercury_basins',
      'northstar:mercury_hills',
      'northstar:mercury_icy_caverns',
      'northstar:mercury_magmatic_caverns',
    ]);
  });

  ServerEvents.tags('block', (event) => {
    event.removeAll('northstar:tier_1_heat_resistance');
    event.removeAll('northstar:tier_2_heat_resistance');
    event.removeAll('northstar:tier_3_heat_resistance');

    event.add('northstar:tier_1_heat_resistance', [
      'northstar:tungsten_block',
      'createmetallurgy:tungsten_block',
      'northstar:tungsten_sheetmetal',
      'northstar:tungsten_plating',
      'northstar:tungsten_pillar',
    ]);

    event.add('northstar:tier_2_heat_resistance', [
      'northstar:titanium_sheetmetal',
      'northstar:titanium_plating',
      'northstar:titanium_pillar',
    ]);

    event.add('northstar:tier_3_heat_resistance', [
      'northstar:martian_steel_sheetmetal',
      'northstar:martian_steel_plating',
      'northstar:martian_steel_pillar',
      'northstar:martian_steel_blue_lamp',
      'northstar:martian_steel_lamp',
      'northstar:martian_steel_large_plating',
    ]);
  });

  ServerEvents.tags('item', (event) => {
    event.add('northstar:heat_resistant', [
      'minecraft:netherite_helmet',
      'minecraft:netherite_chestplate',
      'minecraft:netherite_boots',
      'create_jetpack:netherite_jetpack',
      'create_sa:netherite_jetpack_chestplate',
      'iceandfire:dragonsteel_ice_helmet',
      'iceandfire:dragonsteel_ice_chestplate',
      'iceandfire:dragonsteel_ice_leggings',
      'iceandfire:dragonsteel_ice_boots',
    ]);

    event.add('northstar:insulating', [
      'iceandfire:dragonsteel_fire_helmet',
      'iceandfire:dragonsteel_fire_chestplate',
      'iceandfire:dragonsteel_fire_leggings',
      'iceandfire:dragonsteel_fire_boots',
    ]);
  });

  ServerEvents.tags('entity_type', (event) => {
    event.add('northstar:can_survive_cold', '#createdelightcore:can_survive_northstar');
    event.add('northstar:can_survive_heat', '#createdelightcore:can_survive_northstar');
    event.add('northstar:doesnt_require_oxygen', '#createdelightcore:can_survive_northstar');

    event.add('createdelightcore:can_survive_northstar', [
      // Existing generic and non-living entries
      'iceandfire:mob_skull',
      'iceandfire:dragon_egg',
      'iceandfire:dragon_skull',
      'minecraft:sheep',
      'minecraft:chicken',
      'alexsmobsup:cosmic_cod',

      // Mars - Ice and Fire (existing dragons + Dreadland mobs)
      'iceandfire:fire_dragon',
      'iceandfire:ice_dragon',
      'iceandfire:dread_beast',
      'iceandfire:dread_ghoul',
      'iceandfire:dread_horse',
      'iceandfire:dread_knight',
      'iceandfire:dread_lich',
      'iceandfire:dread_scuttler',
      'iceandfire:dread_thrall',

      // Mars - Alex's Caves Primordial Caves
      'alexscavesup:atlatitan',
      'alexscavesup:grottoceratops',
      'alexscavesup:luxtructosaurus',
      'alexscavesup:relicheirus',
      'alexscavesup:subterranodon',
      'alexscavesup:tremorsaurus',
      'alexscavesup:tremorzilla',
      'alexscavesup:trilocaris',
      'alexscavesup:vallumraptor',

      // Enceladus - Ice and Fire
      'iceandfire:siren',
      'iceandfire:sea_serpent',

      // Enceladus - Alex's Caves Abyssal Chasm
      'alexscavesup:deep_one',
      'alexscavesup:deep_one_knight',
      'alexscavesup:deep_one_mage',
      'alexscavesup:gossamer_worm',
      'alexscavesup:hullbreaker',
      'alexscavesup:lanternfish',
      'alexscavesup:mine_guardian',
      'alexscavesup:sea_pig',
      'alexscavesup:tripodfish',

      // Pluto - Alex's Caves Forlorn Hollows
      'alexscavesup:corrodent',
      'alexscavesup:forsaken',
      'alexscavesup:gloomoth',
      'alexscavesup:underzealot',
      'alexscavesup:vesper',
      'alexscavesup:watcher',

      // Ceres - Alex's Caves Candy Cavity
      'alexscavesup:candicorn',
      'alexscavesup:caniac',
      'alexscavesup:caramel_cube',
      'alexscavesup:gingerbread_man',
      'alexscavesup:gumbeeper',
      'alexscavesup:gum_worm',
      'alexscavesup:gummy_bear',
      'alexscavesup:licowitch',
      'alexscavesup:sweetish_fish',

      // Moon - Ice and Fire (existing)
      'iceandfire:cockatrice',
      'iceandfire:cyclops',
      'iceandfire:gorgon',

      // Venus - Ice and Fire and Alex's Caves Toxic Caves (existing)
      'iceandfire:amphithere',
      'iceandfire:deathworm',
      'iceandfire:hydra',
      'iceandfire:lightning_dragon',
      'alexscavesup:brainiac',
      'alexscavesup:gammaroach',
      'alexscavesup:nucleeper',
      'alexscavesup:radgill',
      'alexscavesup:raycat',

      // Mercury - Ice and Fire (existing) and Alex's Caves Magnetic Caves (existing)
      'iceandfire:stymphalian_bird',
      'alexscavesup:boundroid',
      'alexscavesup:boundroid_winch',
      'alexscavesup:ferrouslime',
      'alexscavesup:magnetron',
      'alexscavesup:notor',
      'alexscavesup:teletor',
    ]);
  });
}
