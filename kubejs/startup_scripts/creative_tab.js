// Live 1.21.1 creative-tab removals and additions reconciled from origin/tmp/488.
// Wrap in an IIFE so local Java bindings cannot collide with util.js in the shared startup scope.
(() => {
  const TabRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
  const TabResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');

  const DISABLED_CDG_MOLDS = new Set([
    'createdieselgenerators:bowl',
    'createdieselgenerators:lines',
    'createdieselgenerators:chain',
    'createdieselgenerators:bar',
  ]);

  // 51 live Bakeries 1.0.4 items. Apply to both tabs because 1.0.4 regrouped the old split.
  const BAKERIES_REMOVALS = [
    'bakeries:bearnaise',
    'bakeries:black_white_concrete',
    'bakeries:blender',
    'bakeries:bottle_butter',
    'bakeries:bottle_cream',
    'bakeries:brown_sugar_latte',
    'bakeries:butter_cube',
    'bakeries:butter_flour_sand',
    'bakeries:cake_base',
    'bakeries:cake_paste_bucket',
    'bakeries:carrot_cake',
    'bakeries:cheese_cube',
    'bakeries:cheese_tank',
    'bakeries:cocoa_dough',
    'bakeries:cocoa_powder',
    'bakeries:coffee_bean',
    'bakeries:coffee_table',
    'bakeries:cream_bingle_coffee',
    'bakeries:drink_cup',
    'bakeries:egg_yolk_paste_bucket',
    'bakeries:fermentation_tank',
    'bakeries:flour_sieve',
    'bakeries:foamed_protein_bucket',
    'bakeries:fresh_cheese_cube',
    'bakeries:ground_coffee',
    'bakeries:iced_american',
    'bakeries:iced_latte',
    'bakeries:matcha_latte',
    'bakeries:matcha_parfait',
    'bakeries:moka_pot',
    'bakeries:moka_pot_fill',
    'bakeries:mould_cake_paste',
    'bakeries:mould_carrot_cake_paste',
    'bakeries:mould_red_velvet_cake_paste',
    'bakeries:olive',
    'bakeries:olive_oil',
    'bakeries:oven',
    'bakeries:pastry',
    'bakeries:raw_coffee_bean',
    'bakeries:raw_egg_yolk',
    'bakeries:raw_protein',
    'bakeries:red_velvet_cake',
    'bakeries:red_velvet_cake_base',
    'bakeries:salted_dough',
    'bakeries:sofa_light_gray',
    'bakeries:sofa_red',
    'bakeries:tomato',
    'bakeries:whole_egg',
    'bakeries:whole_wheat_flour',
    'bakeries:whole_wheat_flour_bag',
    'bakeries:yeast_tank',
  ];

  const NORTHSTAR_REMOVALS = [
    'northstar:vanilla_ice_cream',
    'northstar:chocolate_ice_cream',
    'northstar:strawberry_ice_cream',
    'northstar:raw_ice_cream_cone',
    'northstar:ice_cream_cone',
    'northstar:solar_panel',
    'northstar:circuit_engraver',
    'northstar:electrolysis_machine',
    'northstar:moon_titanium_ore',
    'northstar:moon_deep_titanium_ore',
  ];

  const LUSH_CONFITURE_ITEMS = [
    'createdelightcore:lush_confiture_jelly_bottle',
    'createdelightcore:lush_confiture_jelly',
    'createdelightcore:lush_confiture_jello',
    'createdelightcore:lush_confiture_jello_item',
  ];

  // ItemPredicate.wrap accepts a JS function; a Set lookup is O(1) per tab stack.
  const removeExisting = (event, ids) => {
    const existing = ids.filter((id) => global.itemExists(id));
    if (!existing.length) {
      return;
    }

    const removeSet = new Set(existing);
    event.remove((stack) => removeSet.has(String(TabRegistries.ITEM.getKey(stack.getItem()))));
  };

  const addExisting = (event, ids) => {
    const existing = ids.filter((id) => global.itemExists(id));
    if (!existing.length) {
      return;
    }

    event.add(existing);
  };

  const infiniteSourceCells = () => {
    if (!Array.isArray(global.INFINITE_SOURCE_FLUIDS)) {
      return [];
    }

    const cells = [];
    global.INFINITE_SOURCE_FLUIDS.forEach((fluid) => {
      const id = `createdelightcore:${fluid.replace(':', '_')}_cell`;
      if (global.itemExists(id)) {
        cells.push(id);
      }
    });
    return cells;
  };

  const removeDisabledCdgMolds = (event) => {
    const moldTypeComponent = TabRegistries.DATA_COMPONENT_TYPE.get(
      TabResourceLocation.parse('createdieselgenerators:mold_type')
    );
    if (!moldTypeComponent) {
      return;
    }

    event.remove((stack) => {
      if (String(TabRegistries.ITEM.getKey(stack.getItem())) !== 'createdieselgenerators:mold') {
        return false;
      }

      const moldType = stack.get(moldTypeComponent);
      return moldType != null && DISABLED_CDG_MOLDS.has(String(moldType));
    });
  };

  const registerTab = (tabId, callback) => {
    const namespace = tabId.split(':')[0];
    if (namespace !== 'minecraft' && namespace !== 'kubejs' && !global.hasMod(namespace)) {
      return;
    }

    StartupEvents.modifyCreativeTab(tabId, callback);
  };

  const REMOVALS = {
    'alexscavesup:candy_cavity': ['alexscavesup:hot_chocolate_bottle'],
    'alexscavesup:toxic_caves': ['alexscavesup:nuclear_furnace_component'],
    'appliedcreate:main': [
      'appliedcreate:advanced_stress_circuit_board',
      'appliedcreate:advanced_stress_processor',
      'appliedcreate:andesite_stress_cell_housing',
      'appliedcreate:brass_stress_cell_housing',
      'appliedcreate:creative_stress_cell',
      'appliedcreate:kinetic_energy_acceptor',
      'appliedcreate:me_gearbox',
      'appliedcreate:stress_circuit_board',
      'appliedcreate:stress_processor',
      'appliedcreate:stress_storage_cell_16k',
      'appliedcreate:stress_storage_cell_16m',
      'appliedcreate:stress_storage_cell_1k',
      'appliedcreate:stress_storage_cell_1m',
      'appliedcreate:stress_storage_cell_256k',
      'appliedcreate:stress_storage_cell_256m',
      'appliedcreate:stress_storage_cell_4k',
      'appliedcreate:stress_storage_cell_4m',
      'appliedcreate:stress_storage_cell_64k',
      'appliedcreate:stress_storage_cell_64m',
      'appliedcreate:stress_storage_component_16k',
      'appliedcreate:stress_storage_component_16m',
      'appliedcreate:stress_storage_component_1k',
      'appliedcreate:stress_storage_component_1m',
      'appliedcreate:stress_storage_component_256k',
      'appliedcreate:stress_storage_component_256m',
      'appliedcreate:stress_storage_component_4k',
      'appliedcreate:stress_storage_component_4m',
      'appliedcreate:stress_storage_component_64k',
      'appliedcreate:stress_storage_component_64m',
    ],
    'bakeries:0_bakeries_tab': BAKERIES_REMOVALS,
    'bakeries:1_bakeries_sfp_tab': BAKERIES_REMOVALS,
    'brewinandchewin:brewinandchewin': [
      'brewinandchewin:kimchi',
      'brewinandchewin:pizza_slice',
      'brewinandchewin:quiche',
      'brewinandchewin:quiche_slice',
      'brewinandchewin:sweet_berry_jam',
      'brewinandchewin:glow_berry_marmalade',
      'brewinandchewin:apple_jelly',
    ],
    'butchercraft:items': [
      'butchercraft:sausage_block_item',
      'butchercraft:cooked_sausage_block_item',
      'butchercraft:sausage_linked',
      'butchercraft:sausage',
      'butchercraft:cooked_sausage',
    ],
    'casualnessdelight:casualnessdelight': ['casualnessdelight:raw_cheese_wheel'],
    'corn_delight:corn_delight': [
      'corn_delight:cob_pipe',
      'corn_delight:corn',
      'corn_delight:corn_dog',
      'corn_delight:cornbread_batter',
      'corn_delight:corncob',
      'corn_delight:creamed_corn',
      'corn_delight:grilled_corn',
      'corn_delight:nachos_bowl',
      'corn_delight:popcorn',
      'corn_delight:taco',
      'corn_delight:tortilla',
      'corn_delight:tortilla_chip',
    ],
    'crabbersdelight:farmersdelight': ['crabbersdelight:cooked_glow_squid_tentacles'],
    'create_bic_bit:base': [
      'create_bic_bit:unripe_cheese',
      'create_bic_bit:waxed_unripe_cheese',
      'create_bic_bit:young_cheese',
      'create_bic_bit:waxed_young_cheese',
      'create_bic_bit:aged_cheese',
      'create_bic_bit:waxed_aged_cheese',
      'create_bic_bit:unripe_cheese_wedge',
      'create_bic_bit:young_cheese_wedge',
      'create_bic_bit:aged_cheese_wedge',
      'create_bic_bit:crystallised_oil',
      'create_bic_bit:frying_oil_bottle',
      'create_bic_bit:frying_oil_bucket',
      'create_bic_bit:ketchup_bucket',
    ],
    'create_confectionery:create_confectionery_tab': [
      'create_confectionery:crushed_cocoa',
      'create_confectionery:cocoa_powder',
      'create_confectionery:cocoa_butter',
      'create_confectionery:candy_cane_block',
    ],
    'create_deepfried:base': [
      'create_deepfried:apple_slices',
      'create_deepfried:chicken_nuggets',
      'create_deepfried:fish_and_chips',
      'create_deepfried:raw_chicken_nuggets',
      'create_deepfried:raw_springroll',
      'create_deepfried:springroll',
      'create_deepfried:yuca',
    ],
    'create_fantasizing:create_fantasizing_tab': ['create_fantasizing:block_placer'],
    'create_new_age:tab': [
      'create_new_age:electrical_connector',
      'create_new_age:heat_pipe',
      'create_new_age:heat_pump',
      'create_new_age:heater',
      'create_new_age:stirling_engine',
      'create_new_age:solid_corium',
      'create_new_age:corium',
      'create_new_age:reactor_fuel_acceptor',
      'create_new_age:reactor_rod',
      'create_new_age:overcharged_iron_wire',
      'create_new_age:overcharged_golden_wire',
      'create_new_age:overcharged_diamond_wire',
      'create_new_age:reactor_heat_vent',
      'create_new_age:basic_solar_heating_plate',
      'create_new_age:advanced_solar_heating_plate',
      'create_new_age:copper_wire_block',
      'create_new_age:overcharged_iron_wire_block',
      'create_new_age:overcharged_golden_wire_block',
      'create_new_age:overcharged_diamond_wire_block',
      'create_new_age:blank_circuit',
      'create_new_age:copper_circuit',
    ],
    'create_sa:create_stuff_additions_tab': [
      'create_sa:blazing_pickaxe',
      'create_sa:blazing_shovel',
      'create_sa:blazing_axe',
      'create_sa:blazing_cleaver',
      'create_sa:brass_cube',
      'create_sa:heap_of_experience',
      'create_sa:experience_pickaxe',
      'create_sa:experience_axe',
      'create_sa:experience_sword',
      'create_sa:experience_shovel',
      'create_sa:flamethrower',
    ],
    'createaddition:createaddition': [
      'createaddition:chocolate_cake',
      'createaddition:biomass_pellet_block',
      'createaddition:biomass_pellet',
      'createaddition:straw',
      'createaddition:seed_oil_bucket',
      'createaddition:bioethanol_bucket',
      'createaddition:tesla_coil',
    ],
    'createcafe:create_cafe_fluids': [
      'createcafe:aloe_tea_bucket',
      'createcafe:apricot_tea_bucket',
      'createcafe:barberry_tea_bucket',
      'createcafe:blackberry_tea_bucket',
      'createcafe:caramel_syrup_bucket',
      'createcafe:citron_tea_bucket',
      'createcafe:coconut_iced_coffee',
      'createcafe:coconut_syrup_bucket',
      'createcafe:coconut_tea_bucket',
      'createcafe:dragonfruit_tea_bucket',
      'createcafe:gooseberry_tea_bucket',
      'createcafe:grapefruit_tea_bucket',
      'createcafe:guava_tea_bucket',
      'createcafe:jackfruit_tea_bucket',
      'createcafe:lavender_tea_bucket',
      'createcafe:mana_tea_bucket',
      'createcafe:mandarin_tea_bucket',
      'createcafe:papaya_tea_bucket',
      'createcafe:passionfruit_tea_bucket',
      'createcafe:plum_tea_bucket',
      'createcafe:pomelo_tea_bucket',
      'createcafe:raspberry_iced_coffee',
      'createcafe:raspberry_syrup_bucket',
      'createcafe:raspberry_tea_bucket',
      'createcafe:redlove_tea_bucket',
      'createcafe:starfruit_tea_bucket',
      'createcafe:tamarind_tea_bucket',
      'createcafe:yucca_tea_bucket',
      'createcafe:melted_sugar_bucket',
      'createcafe:strawberry_syrup_bucket',
      'createcafe:vanilla_syrup_bucket',
      'createcafe:mint_syrup_bucket',
      'createcafe:banana_syrup_bucket',
      'createcafe:filling_bucket',
      'createcafe:coffee_bucket',
    ],
    'createcafe:create_cafe_items': [
      'createcafe:aloe_milk_tea',
      'createcafe:apricot_milk_tea',
      'createcafe:barberry_milk_tea',
      'createcafe:blackberry_milk_tea',
      'createcafe:citron_milk_tea',
      'createcafe:coconut_milk_tea',
      'createcafe:dragonfruit_milk_tea',
      'createcafe:gooseberry_milk_tea',
      'createcafe:grapefruit_milk_tea',
      'createcafe:guava_milk_tea',
      'createcafe:jackfruit_milk_tea',
      'createcafe:lavender_milk_tea',
      'createcafe:mana_berry_milk_tea',
      'createcafe:mandarin_milk_tea',
      'createcafe:papaya_milk_tea',
      'createcafe:passionfruit_milk_tea',
      'createcafe:plum_milk_tea',
      'createcafe:pomelo_milk_tea',
      'createcafe:raspberry_milk_tea',
      'createcafe:redlove_milk_tea',
      'createcafe:starfruit_milk_tea',
      'createcafe:tamarind_milk_tea',
      'createcafe:yucca_milk_tea',
      'createcafe:raspberry_iced_coffee',
      'createcafe:coconut_iced_coffee',
    ],
    'createdeco:props_tab': [
      'createdeco:industrial_iron_coin',
      'createdeco:zinc_coin',
      'createdeco:brass_coin',
      'createdeco:iron_coinstack',
      'createdeco:copper_coinstack',
      'createdeco:industrial_iron_coinstack',
      'createdeco:zinc_coinstack',
      'createdeco:gold_coinstack',
      'createdeco:netherite_coinstack',
      'createdeco:brass_coinstack',
      'createdeco:netherite_nugget',
    ],
    'createdelightcore:food': LUSH_CONFITURE_ITEMS,
    'createdelightcore:materials': ['createdelightcore:forged_steel_ingot'],
    'createdieselgenerators:cdg_creative_tab': [
      'createdieselgenerators:burner',
      'createdieselgenerators:wire_cutters',
      'createdieselgenerators:hammer',
      'createdieselgenerators:chemical_turret',
      'createdieselgenerators:chemical_sprayer',
      'createdieselgenerators:chemical_sprayer_lighter',
    ],
    'createoreexcavation:create_ore_excavation': ['createoreexcavation:vein_finder'],
    'createutilities:base': ['createutilities:void_chest', 'createutilities:gearcube'],
    'frycooks_delight:frycooks_delight_tab': [
      'frycooks_delight:burnt_morsel',
      'frycooks_delight:fried_fish_slice',
      'frycooks_delight:fried_onion_ring',
      'frycooks_delight:hot_grease_bucket',
      'frycooks_delight:lard',
      'frycooks_delight:lard_block',
    ],
    'dumplings_delight:dumplings_delight': [
      'dumplings_delight:chinese_cabbage',
      'dumplings_delight:chinese_cabbage_leaf',
      'dumplings_delight:chinese_cabbage_seeds',
      'dumplings_delight:chinese_cabbage_crate',
      'dumplings_delight:eggplant',
      'dumplings_delight:eggplant_seeds',
      'dumplings_delight:eggplant_crate',
      'dumplings_delight:fennel',
      'dumplings_delight:fennel_seeds',
      'dumplings_delight:fennel_crate',
      'dumplings_delight:garlic_chive',
      'dumplings_delight:garlic_chive_seeds',
      'dumplings_delight:garlic_chive_crate',
      'dumplings_delight:garlic',
      'dumplings_delight:garlic_clove',
      'dumplings_delight:garlic_crate',
      'dumplings_delight:greenonion',
      'dumplings_delight:greenonion_crate',
      'dumplings_delight:vinegar',
    ],
    'extendedae:tab_main': [
      'extendedae:assembler_matrix_frame',
      'extendedae:assembler_matrix_wall',
      'extendedae:assembler_matrix_pattern',
      'extendedae:assembler_matrix_crafter',
      'extendedae:assembler_matrix_speed',
      'extendedae:assembler_matrix_glass',
    ],
    'extendedae_plus:main': [
      'extendedae_plus:infinity_core',
      'extendedae_plus:infinity_biginteger_cell',
      'extendedae_plus:assembler_matrix_upload_core',
      'extendedae_plus:assembler_matrix_speed_plus',
      'extendedae_plus:assembler_matrix_crafter_plus',
      'extendedae_plus:assembler_matrix_pattern_plus',
      'extendedae_plus:oblivion_singularity',
      'extendedae_plus:basic_core',
      'extendedae_plus:storage_core',
      'extendedae_plus:spatial_core',
    ],
    'lightmanscurrency:machines': ['lightmanscurrency:coinmint'],
    'lightmanscurrency:coins': [
      'lightmanscurrency:coin_diamond',
      'lightmanscurrency:coinpile_copper',
      'lightmanscurrency:coinpile_iron',
      'lightmanscurrency:coinpile_gold',
      'lightmanscurrency:coinpile_emerald',
      'lightmanscurrency:coinpile_diamond',
      'lightmanscurrency:coinpile_netherite',
      'lightmanscurrency:coinblock_copper',
      'lightmanscurrency:coinblock_iron',
      'lightmanscurrency:coinblock_gold',
      'lightmanscurrency:coinblock_emerald',
      'lightmanscurrency:coinblock_diamond',
      'lightmanscurrency:coinblock_netherite',
      'lightmanscurrency:coin_chocolate_copper',
      'lightmanscurrency:coinpile_chocolate_copper',
      'lightmanscurrency:coinblock_chocolate_copper',
      'lightmanscurrency:coin_chocolate_iron',
      'lightmanscurrency:coinpile_chocolate_iron',
      'lightmanscurrency:coinblock_chocolate_iron',
      'lightmanscurrency:coin_chocolate_gold',
      'lightmanscurrency:coinpile_chocolate_gold',
      'lightmanscurrency:coinblock_chocolate_gold',
      'lightmanscurrency:coin_chocolate_emerald',
      'lightmanscurrency:coinpile_chocolate_emerald',
      'lightmanscurrency:coinblock_chocolate_emerald',
      'lightmanscurrency:coin_chocolate_diamond',
      'lightmanscurrency:coinpile_chocolate_diamond',
      'lightmanscurrency:coinblock_chocolate_diamond',
      'lightmanscurrency:coin_chocolate_netherite',
      'lightmanscurrency:coinpile_chocolate_netherite',
      'lightmanscurrency:coinblock_chocolate_netherite',
    ],
    'luncheonmeatsdelight:luncheonmeatsdelight_tab': ['luncheonmeatsdelight:sliced_toast'],
    'megacells:tab': [
      'megacells:mega_interface',
      'megacells:mega_pattern_provider',
      'megacells:cable_mega_interface',
      'megacells:cable_mega_pattern_provider',
    ],
    'minecraft:ingredients': [
      'dreadsteel:dreadsteel_ingot',
      'dreadsteel:kit_default',
      'dreadsteel:kit_white',
      'dreadsteel:kit_black',
      'dreadsteel:kit_bronze',
    ],
    'minecraft:redstone_blocks': ['mbd2:mbd_gadgets'],
    'minecraft:functional_blocks': ['quark:iron_ladder'],
    'mynethersdelight:main': [
      'mynethersdelight:roasted_sausage',
      'mynethersdelight:hoglin_sausage',
      'mynethersdelight:slices_of_bread',
      'mynethersdelight:toasts',
    ],
    'northstar:items': NORTHSTAR_REMOVALS,
    'northstar:blocks': NORTHSTAR_REMOVALS,
    'northstar:tech': NORTHSTAR_REMOVALS,
    'ratatouille:base': [
      'ratatouille:compost_residue',
      'ratatouille:boil_stone',
      'ratatouille:ripen_matter_fold',
      'ratatouille:compost_mass',
      'ratatouille:bio_gas_bucket',
      'ratatouille:compost_tea_bucket',
      'ratatouille:egg_yolk_bucket',
      'ratatouille:cake_batter_bucket',
      'ratatouille:mince_meat_bucket',
    ],
    'refurbished_furniture:creative_tab': [
      'refurbished_furniture:sea_salt',
      'refurbished_furniture:wheat_flour',
      'refurbished_furniture:dough',
      'refurbished_furniture:cheese',
      'refurbished_furniture:bread_slice',
      'refurbished_furniture:toast',
      'refurbished_furniture:knife',
      'refurbished_furniture:sweet_berry_jam',
      'refurbished_furniture:sweet_berry_jam_toast',
      'refurbished_furniture:glow_berry_jam',
      'refurbished_furniture:glow_berry_jam_toast',
    ],
    'torchmaster:torchmaster': ['torchmaster:feral_flare_lantern', 'torchmaster:frozen_pearl'],
    'trailandtales_delight:item': ['trailandtales_delight:curd_block'],
    'vintagedelight:vintage_tab': [
      'vintagedelight:meat_pizza',
      'vintagedelight:meat_pizza_slice',
      'vintagedelight:apple_sauce_bottle',
      'vintagedelight:sweet_berry_jam_bottle',
      'vintagedelight:glow_berry_jam_bottle',
      'vintagedelight:gearo_berry_mason_jar',
      'vintagedelight:gearo_berry_jam_bottle',
    ],
    'vintageimprovements:vintage_improvement_tab': [
      'vintageimprovements:belt_grinder',
      'vintageimprovements:grinder_belt',
      'vintageimprovements:sulfur',
      'vintageimprovements:sulfur_block',
    ],
    'youkaishomecoming:youkais_homecoming': [
      'youkaishomecoming:tea_leaves',
      'youkaishomecoming:tea_leaf_bag',
      'youkaishomecoming:black_tea',
      'youkaishomecoming:green_tea',
      'youkaishomecoming:kettle',
      'youkaishomecoming:oolong_tea',
      'youkaishomecoming:cucumber_seeds',
      'youkaishomecoming:mayonnaise_bottle',
      'youkaishomecoming:sake_bottle',
      'youkaishomecoming:black_grape_juice',
      'youkaishomecoming:white_grape_juice',
      'youkaishomecoming:red_grape_juice',
    ],
  };

  if (global.hasMod('farmersrespite')) {
    REMOVALS['farmersrespite:farmersrespite'] = [
      'farmersrespite:wild_tea_bush',
      'farmersrespite:coffee',
    ];
    REMOVALS['minecraft:food_and_drinks'] = ['farmersrespite:coffee'];
  }

  if (global.hasMod('cosmopolitan')) {
    REMOVALS['cosmopolitan:cosmo_tab_block'] = [
      'cosmopolitan:frozen_dessert_tub',
      'cosmopolitan:copper_frozen_dessert_tub',
      'cosmopolitan:netherite_frozen_dessert_tub',
    ];
    REMOVALS['cosmopolitan:cosmo_tab_item'] = [
      'cosmopolitan:chorus_fruit_popsicle',
      'cosmopolitan:bagel',
      'cosmopolitan:sugarcane_pieces',
      'cosmopolitan:bagasse',
    ];
  }

  const ADDITIONS = {
    'art_of_forging:art_of_forging': [
      'createdelightcore:demonic_codex',
      'createdelightcore:otherworld_note',
      'createdelightcore:dread_heart',
      'createdelightcore:devil_eye',
    ],
    'bakeries:1_bakeries_sfp_tab': [
      'bakeries:mould_toast',
      'bakeries:mould_cheese_cocoa_toast',
      'bakeries:mould_pound_cake',
    ],
    'create_new_age:tab': [
      'alexscavesup:block_of_scarlet_neodymium',
      'alexscavesup:block_of_azure_neodymium',
    ],
    'createdelightcore:machines': ['mbd2:mbd_gadgets', 'createdelightcore:order_deliverer_item'],
    'fruitsdelight:fruits_delight': LUSH_CONFITURE_ITEMS,
    'tetra:default': ['createdelightcore:pale_steel_needle'],
  };

  const tabIds = [];
  const seenTabs = {};
  const addTab = (tabId) => {
    if (!seenTabs[tabId]) {
      seenTabs[tabId] = true;
      tabIds.push(tabId);
    }
  };

  Object.keys(REMOVALS).forEach(addTab);
  Object.keys(ADDITIONS).forEach(addTab);
  addTab('kubejs:tab');

  tabIds.forEach((tabId) => {
    registerTab(tabId, (event) => {
      if (REMOVALS[tabId]) {
        removeExisting(event, REMOVALS[tabId]);
      }

      if (tabId === 'createdieselgenerators:cdg_creative_tab') {
        removeDisabledCdgMolds(event);
      }

      if (tabId === 'extendedae:tab_main') {
        const cells = infiniteSourceCells();
        if (cells.length) {
          event.add(cells);
        }
      }

      if (tabId === 'kubejs:tab') {
        removeExisting(event, infiniteSourceCells());
      }

      if (ADDITIONS[tabId]) {
        addExisting(event, ADDITIONS[tabId]);
      }
    });
  });
})();
