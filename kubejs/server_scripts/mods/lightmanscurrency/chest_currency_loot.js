if (global.hasAllMods(['createdelightcore', 'lootjs'])) {
  (() => {
    const HIGH_TIER_KEYS = [
      'treasure',
      'throne',
      'tomb',
      'crypt',
      'dungeon',
      'citadel',
      'stronghold',
      'sanctorum',
      'secret_lab',
      'maze',
      'torture',
      'prison',
      'armory',
      'nether_portal',
    ];
    const MID_TIER_KEYS = [
      'library',
      'blacksmith',
      'create',
      'castle',
      'mines',
      'temple',
      'ruins',
      'tower',
    ];
    const IDAS_CHEST_TABLES = [
      'idas:chests/abandonedhouse/abandonedhouse',
      'idas:chests/abandonedhouse/abandonedhouse_create',
      'idas:chests/abandonedhouse/abandonedhouse_library',
      'idas:chests/ancient_mines/minesbasic',
      'idas:chests/ancient_mines/minescreate',
      'idas:chests/ancient_mines/mineshall',
      'idas:chests/ancient_portal/ancient_portal_nether',
      'idas:chests/ancient_portal/ancient_portal_overworld',
      'idas:chests/ancient_statue/ancient_statue_jungle',
      'idas:chests/ancient_statue/ancient_statue_treasure_desert',
      'idas:chests/ancient_statue/ancient_statue_treasure_jungle',
      'idas:chests/ancient_statue/ancient_statue_treasure_plains',
      'idas:chests/apothecary_abode/apothecary_abode',
      'idas:chests/apothecary_abode/apothecary_abode_books',
      'idas:chests/archmages_tower/archmages_tower',
      'idas:chests/archmages_tower/archmages_tower_library',
      'idas:chests/archmages_tower/archmages_tower_treasure',
      'idas:chests/bazaar/bazaar',
      'idas:chests/bazaar/bazaar_food',
      'idas:chests/bazaar/bazaar_tools',
      'idas:chests/bearclaw_inn/bearclaw_inn_bedroom',
      'idas:chests/bearclaw_inn/bearclaw_inn_food',
      'idas:chests/beekeepers_house/beekeepers_bedroom',
      'idas:chests/beekeepers_house/beekeepers_food',
      'idas:chests/beekeepers_house/beekeepers_tools',
      'idas:chests/botanist/botanist',
      'idas:chests/botanist/botanist_bedroom',
      'idas:chests/botanist/botanist_food',
      'idas:chests/brickhouse/brickhouse',
      'idas:chests/brickhouse/brickhouse_library',
      'idas:chests/brickhouse/brickhouse_windmill',
      'idas:chests/castle/castle',
      'idas:chests/castle/castle_bedroom',
      'idas:chests/castle/castle_food',
      'idas:chests/castle/castle_library',
      'idas:chests/castle/castle_throne',
      'idas:chests/collectors_museum/museum_basic',
      'idas:chests/collectors_museum/museum_bedroom',
      'idas:chests/collectors_museum/museum_farm',
      'idas:chests/collectors_museum/museum_food',
      'idas:chests/collectors_museum/museum_jail',
      'idas:chests/collectors_museum/museum_library',
      'idas:chests/collectors_museum/museum_space',
      'idas:chests/collectors_museum/museum_treasure',
      'idas:chests/cottage/cottage',
      'idas:chests/desert_pyramid/desert_pyramid',
      'idas:chests/desert_pyramid/desert_pyramid_library',
      'idas:chests/desert_pyramid/desert_pyramid_surface',
      'idas:chests/desert_pyramid/desert_pyramid_tomb',
      'idas:chests/desert_pyramid/desert_pyramid_tools',
      'idas:chests/desert_pyramid/desert_pyramid_treasure',
      'idas:chests/dig_site/dig_site',
      'idas:chests/dig_site/dig_site_desert',
      'idas:chests/dig_site/dig_site_tools',
      'idas:chests/dig_site/dig_site_treasure',
      'idas:chests/dread_citadel/dread_citadel',
      'idas:chests/dread_citadel/dread_citadel_library',
      'idas:chests/dread_citadel/dread_citadel_throne',
      'idas:chests/enchantingtower/enchantingtower_basic',
      'idas:chests/enchantingtower/enchantingtower_basic_ars',
      'idas:chests/enchantingtower/enchantingtower_library',
      'idas:chests/enchantingtower/enchantingtower_top',
      'idas:chests/enchantingtower/enchantingtower_top_ars',
      'idas:chests/farmhouse/farmhouse',
      'idas:chests/farmhouse/farmhouse_bedroom',
      'idas:chests/farmhouse/farmhouse_food',
      'idas:chests/farmhouse/farmhouse_mill',
      'idas:chests/fishermans_lodge/fishermans_lodge',
      'idas:chests/fishermans_lodge/fishermans_lodge_tools',
      'idas:chests/frozen_crypt/frozen_crypt',
      'idas:chests/haunted_manor/haunted_manor',
      'idas:chests/haunted_manor/haunted_manor_library',
      'idas:chests/haunted_manor/haunted_manor_tools',
      'idas:chests/haunted_manor/haunted_manor_treasure',
      'idas:chests/haunted_manor/if_haunted_manor',
      'idas:chests/hermits_hollow/hollow_bedroom',
      'idas:chests/hermits_hollow/hollow_food',
      'idas:chests/hunters_cabin/hunters_cabin',
      'idas:chests/hunters_cabin/hunters_cabin_library',
      'idas:chests/hunters_cabin/hunters_cabin_tools',
      'idas:chests/labyrinth/if_labyrinth_tomb',
      'idas:chests/labyrinth/labyrinth',
      'idas:chests/labyrinth/labyrinth_croc',
      'idas:chests/labyrinth/labyrinth_library',
      'idas:chests/labyrinth/labyrinth_tomb',
      'idas:chests/labyrinth/labyrinth_treasure',
      'idas:chests/mason_house/mason_house',
      'idas:chests/mason_house/mason_house_bedroom',
      'idas:chests/mason_house/mason_house_food',
      'idas:chests/necromancers_spire/necromancers_spire',
      'idas:chests/nexus/nexus',
      'idas:chests/pillager_camp/pillager_camp',
      'idas:chests/pillager_fortress/pillager_basic',
      'idas:chests/pillager_fortress/pillager_bedroom',
      'idas:chests/pillager_fortress/pillager_jail',
      'idas:chests/pillager_fortress/pillager_library',
      'idas:chests/pumpkin_cafe/pumpkin_cafe',
      'idas:chests/pumpkin_cafe/pumpkin_cafe_bedroom',
      'idas:chests/pumpkin_cafe/pumpkin_cafe_kitchen',
      'idas:chests/pumpkin_cafe/pumpkin_cafe_storage',
      'idas:chests/pumpkin_cafe/pumpkin_cafe_treasure',
      'idas:chests/redhorn_guild/redhorn_guild',
      'idas:chests/redhorn_guild/redhorn_guild_bedroom',
      'idas:chests/redhorn_guild/redhorn_guild_tools',
      'idas:chests/ruined_church/ruined_church',
      'idas:chests/ruined_fort/ruined_fort',
      'idas:chests/ruins_of_the_deep/ruins_basic',
      'idas:chests/ruins_of_the_deep/ruins_bedroom',
      'idas:chests/ruins_of_the_deep/ruins_create',
      'idas:chests/ruins_of_the_deep/ruins_food',
      'idas:chests/ruins_of_the_deep/ruins_library',
      'idas:chests/ruins_of_the_deep/ruins_ocean',
      'idas:chests/ruins_of_the_deep/ruins_tools',
      'idas:chests/ruins_of_the_deep/ruins_treasure',
      'idas:chests/sirens_cove/sirens_cove',
      'idas:chests/sunken_ship/sunken_ship_supply',
      'idas:chests/sunken_ship/sunken_ship_treasure',
      'idas:chests/the_log/the_log',
      'idas:chests/the_log/the_log_tools',
      'idas:chests/tinkers_citadel/tinkers_citadel',
      'idas:chests/tinkers_citadel/tinkers_citadel_bedroom',
      'idas:chests/tinkers_citadel/tinkers_citadel_create',
      'idas:chests/tinkers_citadel/tinkers_citadel_library',
      'idas:chests/tinkers_citadel/tinkers_citadel_tools',
      'idas:chests/tinkers_citadel/tinkers_citadel_vault',
      'idas:chests/tinkers_workshop/tinkers_workshop',
      'idas:chests/tinkers_workshop/tinkers_workshop_basic',
      'idas:chests/tinkers_workshop/tinkers_workshop_bedroom',
      'idas:chests/tinkers_workshop/tinkers_workshop_tools',
      'idas:chests/tinkers_workshop/tinkers_workshop_vault',
      'idas:chests/train_ruins/train_ruins',
      'idas:chests/train_ruins/train_ruins_bedroom',
      'idas:chests/train_ruins/train_ruins_create',
      'idas:chests/tree_of_wisdom/tree_of_wisdom',
      'idas:chests/treetop_tavern/treetop_tavern',
      'idas:chests/treetop_tavern/treetop_tavern_bedroom',
      'idas:chests/treetop_tavern/treetop_tavern_food',
      'idas:chests/treetop_tavern/treetop_tavern_tools',
      'idas:chests/tudor_pub/tudor_pub_barrel',
      'idas:chests/tudor_pub/tudor_pub_bedroom',
      'idas:chests/tudor_pub/tudor_pub_kitchen',
      'idas:chests/tudor_pub/tudor_pub_storage',
      'idas:chests/tudor_pub/tudor_pub_treasure',
      'idas:chests/wacky_wares/wacky_wares_animals',
      'idas:chests/wacky_wares/wacky_wares_create_machines',
      'idas:chests/wacky_wares/wacky_wares_crystals',
      'idas:chests/wacky_wares/wacky_wares_farming',
      'idas:chests/wacky_wares/wacky_wares_fishing',
      'idas:chests/wacky_wares/wacky_wares_furniture',
      'idas:chests/wacky_wares/wacky_wares_gardening',
      'idas:chests/wacky_wares/wacky_wares_kitchen',
      'idas:chests/wacky_wares/wacky_wares_mining',
      'idas:chests/wacky_wares/wacky_wares_misc',
      'idas:chests/wacky_wares/wacky_wares_storage',
      'idas:chests/wacky_wares/wacky_wares_store',
      'idas:chests/windswept_shrine/windswept_shrine',
      'idas:chests/winter_wagon/winter_wagon',
      'idas:chests/winter_wagon/winter_wagon_tools',
      'idas:chests/witches_treestump/witches_treestump',
      'idas:chests/wizardtower/wizardtower_basic',
      'idas:chests/wizardtower/wizardtower_library',
      'idas:chests/wizardtower/wizardtower_top',
    ];
    const INTEGRATED_VILLAGES_CHEST_TABLES = [
      'integrated_villages:chests/airship_village/airship_village',
      'integrated_villages:chests/airship_village/airship_village_bedroom',
      'integrated_villages:chests/airship_village/airship_village_blacksmith',
      'integrated_villages:chests/airship_village/airship_village_cartographer',
      'integrated_villages:chests/airship_village/airship_village_cleric',
      'integrated_villages:chests/airship_village/airship_village_create',
      'integrated_villages:chests/airship_village/airship_village_farmhouse',
      'integrated_villages:chests/airship_village/airship_village_fletcher',
      'integrated_villages:chests/airship_village/airship_village_kitchen',
      'integrated_villages:chests/airship_village/airship_village_leatherworker',
      'integrated_villages:chests/airship_village/airship_village_library',
      'integrated_villages:chests/airship_village/airship_village_mason',
      'integrated_villages:chests/airship_village/airship_village_shepard',
      'integrated_villages:chests/airship_village/airship_village_treasure',
      'integrated_villages:chests/cabin_village/cabin_village',
      'integrated_villages:chests/cabin_village/cabin_village_bedroom',
      'integrated_villages:chests/cabin_village/cabin_village_blacksmith',
      'integrated_villages:chests/cabin_village/cabin_village_cartographer',
      'integrated_villages:chests/cabin_village/cabin_village_cleric',
      'integrated_villages:chests/cabin_village/cabin_village_farmhouse',
      'integrated_villages:chests/cabin_village/cabin_village_fisherman',
      'integrated_villages:chests/cabin_village/cabin_village_fletcher',
      'integrated_villages:chests/cabin_village/cabin_village_kitchen',
      'integrated_villages:chests/cabin_village/cabin_village_leatherworker',
      'integrated_villages:chests/cabin_village/cabin_village_library',
      'integrated_villages:chests/cabin_village/cabin_village_mason',
      'integrated_villages:chests/cabin_village/cabin_village_shepard',
      'integrated_villages:chests/clockwork_village/clockwork_village',
      'integrated_villages:chests/clockwork_village/clockwork_village_bedroom',
      'integrated_villages:chests/clockwork_village/clockwork_village_blacksmith',
      'integrated_villages:chests/clockwork_village/clockwork_village_cartographer',
      'integrated_villages:chests/clockwork_village/clockwork_village_cleric',
      'integrated_villages:chests/clockwork_village/clockwork_village_farmhouse',
      'integrated_villages:chests/clockwork_village/clockwork_village_fisherman',
      'integrated_villages:chests/clockwork_village/clockwork_village_fletcher',
      'integrated_villages:chests/clockwork_village/clockwork_village_kitchen',
      'integrated_villages:chests/clockwork_village/clockwork_village_leatherworker',
      'integrated_villages:chests/clockwork_village/clockwork_village_library',
      'integrated_villages:chests/clockwork_village/clockwork_village_mason',
      'integrated_villages:chests/clockwork_village/clockwork_village_shepard',
      'integrated_villages:chests/kutcha_village/kutcha_village',
      'integrated_villages:chests/kutcha_village/kutcha_village_bedroom',
      'integrated_villages:chests/kutcha_village/kutcha_village_blacksmith',
      'integrated_villages:chests/kutcha_village/kutcha_village_cartographer',
      'integrated_villages:chests/kutcha_village/kutcha_village_cleric',
      'integrated_villages:chests/kutcha_village/kutcha_village_farmhouse',
      'integrated_villages:chests/kutcha_village/kutcha_village_fisherman',
      'integrated_villages:chests/kutcha_village/kutcha_village_fletcher',
      'integrated_villages:chests/kutcha_village/kutcha_village_kitchen',
      'integrated_villages:chests/kutcha_village/kutcha_village_leatherworker',
      'integrated_villages:chests/kutcha_village/kutcha_village_library',
      'integrated_villages:chests/kutcha_village/kutcha_village_mason',
      'integrated_villages:chests/kutcha_village/kutcha_village_shepard',
      'integrated_villages:chests/marketstead_village/marketstead_village',
      'integrated_villages:chests/marketstead_village/marketstead_village_bedroom',
      'integrated_villages:chests/marketstead_village/marketstead_village_blacksmith',
      'integrated_villages:chests/marketstead_village/marketstead_village_butcher',
      'integrated_villages:chests/marketstead_village/marketstead_village_cleric',
      'integrated_villages:chests/marketstead_village/marketstead_village_create',
      'integrated_villages:chests/marketstead_village/marketstead_village_farmhouse',
      'integrated_villages:chests/marketstead_village/marketstead_village_fisherman',
      'integrated_villages:chests/marketstead_village/marketstead_village_fletcher',
      'integrated_villages:chests/marketstead_village/marketstead_village_kitchen',
      'integrated_villages:chests/marketstead_village/marketstead_village_leatherworker',
      'integrated_villages:chests/marketstead_village/marketstead_village_library',
      'integrated_villages:chests/marketstead_village/marketstead_village_mason',
      'integrated_villages:chests/marketstead_village/marketstead_village_tomb',
      'integrated_villages:chests/mediterranean_village/mediterranean_village',
      'integrated_villages:chests/mediterranean_village/mediterranean_village_bedroom',
      'integrated_villages:chests/mediterranean_village/mediterranean_village_blacksmith',
      'integrated_villages:chests/mediterranean_village/mediterranean_village_butcher',
      'integrated_villages:chests/mediterranean_village/mediterranean_village_create',
      'integrated_villages:chests/mediterranean_village/mediterranean_village_farmhouse',
      'integrated_villages:chests/mediterranean_village/mediterranean_village_kitchen',
      'integrated_villages:chests/mediterranean_village/mediterranean_village_library',
      'integrated_villages:chests/mediterranean_village/mediterranean_village_shepard',
      'integrated_villages:chests/mediterranean_village/mediterranean_village_treasure',
      'integrated_villages:chests/minka_village/minka_village',
      'integrated_villages:chests/minka_village/minka_village_bedroom',
      'integrated_villages:chests/minka_village/minka_village_blacksmith',
      'integrated_villages:chests/minka_village/minka_village_cartographer',
      'integrated_villages:chests/minka_village/minka_village_cleric',
      'integrated_villages:chests/minka_village/minka_village_farmhouse',
      'integrated_villages:chests/minka_village/minka_village_fisherman',
      'integrated_villages:chests/minka_village/minka_village_fletcher',
      'integrated_villages:chests/minka_village/minka_village_kitchen',
      'integrated_villages:chests/minka_village/minka_village_library',
      'integrated_villages:chests/minka_village/minka_village_treasure',
      'integrated_villages:chests/mossy_mounds/mossy_mounds',
      'integrated_villages:chests/mossy_mounds/mossy_mounds_bedroom',
      'integrated_villages:chests/mossy_mounds/mossy_mounds_blacksmith',
      'integrated_villages:chests/mossy_mounds/mossy_mounds_cartographer',
      'integrated_villages:chests/mossy_mounds/mossy_mounds_cleric',
      'integrated_villages:chests/mossy_mounds/mossy_mounds_farmhouse',
      'integrated_villages:chests/mossy_mounds/mossy_mounds_fisherman',
      'integrated_villages:chests/mossy_mounds/mossy_mounds_fletcher',
      'integrated_villages:chests/mossy_mounds/mossy_mounds_kitchen',
      'integrated_villages:chests/mossy_mounds/mossy_mounds_leatherworker',
      'integrated_villages:chests/mossy_mounds/mossy_mounds_library',
      'integrated_villages:chests/mossy_mounds/mossy_mounds_mason',
      'integrated_villages:chests/mossy_mounds/mossy_mounds_shepard',
      'integrated_villages:chests/mossy_mounds/mossy_mounds_treasure',
      'integrated_villages:chests/oasis_village/oasis_village',
      'integrated_villages:chests/oasis_village/oasis_village_bedroom',
      'integrated_villages:chests/oasis_village/oasis_village_blacksmith',
      'integrated_villages:chests/oasis_village/oasis_village_cartographer',
      'integrated_villages:chests/oasis_village/oasis_village_cleric',
      'integrated_villages:chests/oasis_village/oasis_village_farmhouse',
      'integrated_villages:chests/oasis_village/oasis_village_kitchen',
      'integrated_villages:chests/oasis_village/oasis_village_leatherworker',
      'integrated_villages:chests/oasis_village/oasis_village_library',
      'integrated_villages:chests/oasis_village/oasis_village_mason',
      'integrated_villages:chests/oasis_village/oasis_village_shepard',
      'integrated_villages:chests/pirate_village/pirate_village',
      'integrated_villages:chests/pirate_village/pirate_village_bedroom',
      'integrated_villages:chests/pirate_village/pirate_village_blacksmith',
      'integrated_villages:chests/pirate_village/pirate_village_cartographer',
      'integrated_villages:chests/pirate_village/pirate_village_cleric',
      'integrated_villages:chests/pirate_village/pirate_village_create',
      'integrated_villages:chests/pirate_village/pirate_village_farmhouse',
      'integrated_villages:chests/pirate_village/pirate_village_kitchen',
      'integrated_villages:chests/pirate_village/pirate_village_leatherworker',
      'integrated_villages:chests/pirate_village/pirate_village_library',
      'integrated_villages:chests/pirate_village/pirate_village_mason',
      'integrated_villages:chests/pirate_village/pirate_village_shepard',
      'integrated_villages:chests/pirate_village/pirate_village_treasure',
      'integrated_villages:chests/swamp_village/swamp_village',
      'integrated_villages:chests/swamp_village/swamp_village_armorer',
      'integrated_villages:chests/swamp_village/swamp_village_bedroom',
      'integrated_villages:chests/swamp_village/swamp_village_blacksmith',
      'integrated_villages:chests/swamp_village/swamp_village_butcher',
      'integrated_villages:chests/swamp_village/swamp_village_cleric',
      'integrated_villages:chests/swamp_village/swamp_village_create',
      'integrated_villages:chests/swamp_village/swamp_village_farmhouse',
      'integrated_villages:chests/swamp_village/swamp_village_fisherman',
      'integrated_villages:chests/swamp_village/swamp_village_fletcher',
      'integrated_villages:chests/swamp_village/swamp_village_kitchen',
      'integrated_villages:chests/swamp_village/swamp_village_leatherworker',
      'integrated_villages:chests/swamp_village/swamp_village_library',
      'integrated_villages:chests/swamp_village/swamp_village_mason',
      'integrated_villages:chests/swamp_village/swamp_village_tomb',
      'integrated_villages:chests/tavern_village/tavern_village',
      'integrated_villages:chests/tavern_village/tavern_village_bedroom',
      'integrated_villages:chests/tavern_village/tavern_village_blacksmith',
      'integrated_villages:chests/tavern_village/tavern_village_butcher',
      'integrated_villages:chests/tavern_village/tavern_village_create',
      'integrated_villages:chests/tavern_village/tavern_village_farmhouse',
      'integrated_villages:chests/tavern_village/tavern_village_kitchen',
      'integrated_villages:chests/tavern_village/tavern_village_library',
      'integrated_villages:chests/tavern_village/tavern_village_shepard',
      'integrated_villages:chests/tavern_village/tavern_village_treasure',
    ];
    const NORTHSTAR_CHEST_TABLES = [
      'northstar:chests/lunar_base_chest',
      'northstar:chests/martian_base_chest',
      'northstar:chests/martian_base_seed_chest',
    ];
    const INTEGRATED_STRONGHOLD_CHEST_TABLES = [
      'integrated_stronghold:chests/armory',
      'integrated_stronghold:chests/bedroom',
      'integrated_stronghold:chests/brewing',
      'integrated_stronghold:chests/crypt',
      'integrated_stronghold:chests/dining_hall',
      'integrated_stronghold:chests/enchanting',
      'integrated_stronghold:chests/farm',
      'integrated_stronghold:chests/grand_library',
      'integrated_stronghold:chests/intersection',
      'integrated_stronghold:chests/maze',
      'integrated_stronghold:chests/mine',
      'integrated_stronghold:chests/nether_portal',
      'integrated_stronghold:chests/prison',
      'integrated_stronghold:chests/sanctorum',
      'integrated_stronghold:chests/secret_lab',
      'integrated_stronghold:chests/storage',
      'integrated_stronghold:chests/stronghold',
      'integrated_stronghold:chests/torture_chamber',
      'integrated_stronghold:chests/treasure',
    ];
    const KAISYN_OUTPOST_CHEST_TABLES = [
      'kaisyn:outpost/common/armory',
      'kaisyn:outpost/common/food',
      'kaisyn:outpost/exclusives/outpost_beach_barrel',
      'kaisyn:outpost/exclusives/outpost_mediterranean_barrel',
      'kaisyn:outpost/exclusives/outpost_rustic_barrel',
    ];

    const hasKey = (id, keys) => keys.some((key) => id.indexOf(key) !== -1);

    const tierForTable = (id) => {
      if (hasKey(id, HIGH_TIER_KEYS)) {
        return 3;
      }
      if (hasKey(id, MID_TIER_KEYS)) {
        return 2;
      }
      return 1;
    };

    const currencyTierForTable = (id, baseTier) => {
      if (
        id.indexOf('vault') !== -1 ||
        id.indexOf('throne') !== -1 ||
        id.indexOf('museum_space') !== -1 ||
        id.indexOf('martian_base_chest') !== -1
      ) {
        return 4;
      }
      if (id.indexOf('seed_chest') !== -1) {
        return Math.max(2, baseTier);
      }
      return baseTier;
    };

    const coinEntry = (itemId, weight, countSpec) => {
      const entry = LootEntry.ofItem(itemId).withWeight(weight);
      if (countSpec === undefined) {
        return entry;
      }
      return entry.setCount(countSpec);
    };

    const buildCurrencyPools = (tableId, baseTier) => {
      const tier = currencyTierForTable(tableId, baseTier);

      if (tier >= 4) {
        return [
          {
            name: 'currency_hoard',
            rolls: [1, 1],
            entries: [
              ['createdelightcore:emerald_coin', 15, [1, 2]],
              ['createdelightcore:gold_coin', 6, [4, 8]],
              ['createdelightcore:copper_coin', 2, [8, 16]],
            ],
          },
          {
            name: 'currency_hoard_bonus',
            rolls: [0, 1],
            entries: [
              ['createdelightcore:emerald_coin', 10, [1, 3]],
              ['createdelightcore:gold_coin', 4, [3, 6]],
              ['createdelightcore:netherite_coin', 1],
            ],
          },
        ];
      }

      if (tier === 3) {
        return [
          {
            name: 'currency_cache',
            rolls: [1, 1],
            entries: [
              ['createdelightcore:gold_coin', 18, [1, 3]],
              ['createdelightcore:copper_coin', 7, [4, 10]],
              ['createdelightcore:emerald_coin', 4],
              ['createdelightcore:iron_coin', 2, [20, 40]],
            ],
          },
          {
            name: 'currency_cache_bonus',
            rolls: [0, 1],
            entries: [
              ['createdelightcore:gold_coin', 12, [2, 4]],
              ['createdelightcore:emerald_coin', 5],
              ['createdelightcore:copper_coin', 3, [6, 12]],
            ],
          },
        ];
      }

      if (tier === 2) {
        return [
          {
            name: 'currency_pouch',
            rolls: [1, 1],
            entries: [
              ['createdelightcore:copper_coin', 18, [1, 3]],
              ['createdelightcore:iron_coin', 8, [10, 20]],
              ['createdelightcore:gold_coin', 5],
            ],
          },
          {
            name: 'currency_pouch_bonus',
            rolls: [0, 1],
            entries: [
              ['createdelightcore:copper_coin', 14, [2, 4]],
              ['createdelightcore:gold_coin', 6],
              ['createdelightcore:iron_coin', 4, [12, 24]],
            ],
          },
        ];
      }

      return [
        {
          name: 'currency_loose_change',
          rolls: [1, 1],
          entries: [
            ['createdelightcore:iron_coin', 16, [4, 12]],
            ['createdelightcore:copper_coin', 7, [1, 2]],
          ],
        },
        {
          name: 'currency_loose_change_bonus',
          rolls: [0, 1],
          entries: [
            ['createdelightcore:iron_coin', 12, [2, 8]],
            ['createdelightcore:copper_coin', 4],
          ],
        },
      ];
    };

    const addCurrencyPools = (event, appliedTables, tableId, baseTier) => {
      if (appliedTables[tableId]) {
        return;
      }
      appliedTables[tableId] = true;

      const modifier = event.addTableModifier(tableId);
      buildCurrencyPools(tableId, baseTier).forEach((poolConfig) => {
        modifier.pool((pool) => {
          pool.name(poolConfig.name);
          pool.rolls(poolConfig.rolls);
          poolConfig.entries.forEach((spec) => {
            pool.addEntry(coinEntry(spec[0], spec[1], spec[2]));
          });
        });
      });
    };

    const applyAll = (event) => {
      const appliedTables = {};

      if (global.hasMod('idas')) {
        IDAS_CHEST_TABLES.forEach((id) => {
          addCurrencyPools(event, appliedTables, id, tierForTable(id));
        });
      }

      if (global.hasMod('integrated_villages')) {
        // _treasure/_tomb tables are included once here, matching CDR 339b958f39
        // where bonus tables receive currency in the theme pass only.
        INTEGRATED_VILLAGES_CHEST_TABLES.forEach((id) => {
          addCurrencyPools(event, appliedTables, id, tierForTable(id));
        });
      }

      if (global.hasMod('northstar')) {
        NORTHSTAR_CHEST_TABLES.forEach((id) => {
          addCurrencyPools(event, appliedTables, id, Math.max(2, tierForTable(id)));
        });
      }

      if (global.hasMod('integrated_stronghold')) {
        INTEGRATED_STRONGHOLD_CHEST_TABLES.forEach((id) => {
          addCurrencyPools(event, appliedTables, id, Math.max(2, tierForTable(id)));
        });
      }

      if (global.hasMod('t_and_t')) {
        KAISYN_OUTPOST_CHEST_TABLES.forEach((id) => {
          addCurrencyPools(event, appliedTables, id, Math.max(1, tierForTable(id)));
        });
      }
    };

    LootJS.modifiers((event) => {
      applyAll(event);
    });
  })();
}
