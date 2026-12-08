// priority: 800
// 由 CDR 启动脚本移植：registry_item.js（缺失的物品才注册，已存在则跳过）
StartupEvents.registry('item', (e) => {
  const register = (id, fn) => {
    if (global.cdRegistryAnyExists(id) || global.itemExists(id)) return;
    try {
      fn();
    } catch (err) {
      console.warn('[启动注册跳过] ' + id + ': ' + err);
    }
  };
  register('createdelightcore:carbon_dust', () => {
    e.create('createdelightcore:carbon_dust')
      .translationKey('item.createdelight.carbon_dust')
      .tag('c:dusts')
      .tag('c:dusts/carbon');
  });
  register('createdelightcore:carbon_plate', () => {
    e.create('createdelightcore:carbon_plate')
      .translationKey('item.createdelight.carbon_plate')
      .tag('c:plates')
      .tag('c:plates/carbon');
  });
  register('createdelightcore:andesite_alloy_nugget', () => {
    e.create('createdelightcore:andesite_alloy_nugget')
      .translationKey('item.createdelight.andesite_alloy_nugget')
      .tag('c:nuggets/andesite_alloy');
  });
  register('createdelightcore:potato_stew_beef', () => {
    e.create('createdelightcore:potato_stew_beef', 'create:sequenced_assembly')
      .food((food) => {
        food.nutrition(7).saturation(0.6).meat();
      })
      .translationKey('item.createdelight.potato_stew_beef');
  });
  register('createdelightcore:fugu_roll', () => {
    e.create('createdelightcore:fugu_roll')
      .food((food) => {
        food.nutrition(7).saturation(1);
      })
      .translationKey('item.createdelight.fugu_roll');
  });
  register('createdelightcore:radgill_sushi', () => {
    e.create('createdelightcore:radgill_sushi')
      .texture('cavesdelight:item/radgill_roll')
      .food((food) => {
        food
          .nutrition(7)
          .saturation(0.5)
          .effect('alexscavesup:irradiated', 1200, 2, 1.0)
          .effect('minecraft:saturation', 1200, 0, 1.0);
      })
      .translationKey('item.createdelight.radgill_sushi');
  });
  register('createdelightcore:deep_sea_sushi_roll_slice', () => {
    e.create('createdelightcore:deep_sea_sushi_roll_slice')
      .food((food) => {
        food.nutrition(7).saturation(1).effect('alexscavesup:deepsight', 1200, 0, 1.0);
      })
      .translationKey('item.createdelight.deep_sea_sushi_roll_slice');
  });
  register('createdelightcore:vermicelli', () => {
    e.create('createdelightcore:vermicelli').translationKey('item.createdelight.vermicelli');
  });
  register('createdelightcore:green_tongue_mold_filled', () => {
    e.create('createdelightcore:green_tongue_mold_filled')
      .tag('c:popsicle_mold_filled')
      .translationKey('item.createdelight.green_tongue_mold_filled');
  });
  register('createdelightcore:green_tongue_mold_solid', () => {
    e.create('createdelightcore:green_tongue_mold_solid')
      .tag('c:popsicle_mold_solid')
      .translationKey('item.createdelight.green_tongue_mold_solid');
  });
  register('createdelightcore:butter', () => {
    e.create('createdelightcore:butter')
      .translationKey('item.createdelight.butter')
      .food((food) => {
        food
          .nutrition(1)
          .saturation(1)
          .fastToEat()
          .effect('minecraft:hunger', 200, 1, 1.0)
          .effect('minecraft:nausea', 200, 1, 1.0);
      });
  });
  register('createdelightcore:oil_dough', () => {
    e.create('createdelightcore:oil_dough')
      .translationKey('item.createdelight.oil_dough')
      .food((food) => {
        food
          .nutrition(1)
          .saturation(1)
          .fastToEat()
          .effect('minecraft:hunger', 200, 1, 1.0)
          .effect('minecraft:nausea', 200, 1, 1.0);
      });
  });
  register('createdelightcore:puff_pastry', () => {
    e.create('createdelightcore:puff_pastry')
      .translationKey('item.createdelight.puff_pastry')
      .food((food) => {
        food
          .nutrition(1)
          .saturation(1)
          .fastToEat()
          .effect('minecraft:hunger', 200, 1, 1.0)
          .effect('minecraft:nausea', 200, 1, 1.0);
      });
  });
  register('createdelightcore:raw_pie_crust', () => {
    e.create('createdelightcore:raw_pie_crust').translationKey('item.createdelight.raw_pie_crust');
  });
  register('createdelightcore:yorkshire_pudding_and_beef', () => {
    e.create('createdelightcore:yorkshire_pudding_and_beef')
      .translationKey('item.createdelight.yorkshire_pudding_and_beef')
      .food((food) => {
        food.nutrition(12).saturation(1);
      });
  });
  register('createdelightcore:oil_dough_with_butter', () => {
    e.create('createdelightcore:oil_dough_with_butter', 'create:sequenced_assembly')
      .translationKey('item.createdelight.oil_dough_with_butter')
      .food((food) => {
        food
          .nutrition(1)
          .saturation(1)
          .fastToEat()
          .effect('minecraft:hunger', 200, 1, 0.5)
          .effect('minecraft:nausea', 200, 1, 1.0);
      });
  });
  register('createdelightcore:board_noodles', () => {
    e.create('createdelightcore:board_noodles').translationKey('item.createdelight.board_noodles');
  });
  register('createdelightcore:empty_popsicle', () => {
    e.create('createdelightcore:empty_popsicle')
      .translationKey('item.createdelight.empty_popsicle')
      .food((food) => {
        food.nutrition(2).saturation(0.25).fastToEat();
      });
  });
  register('createdelightcore:raw_calamari', () => {
    e.create('createdelightcore:raw_calamari')
      .translationKey('item.createdelight.raw_calamari')
      .food((food) => {
        food.nutrition(1).saturation(1);
      });
  });
  register('createdelightcore:raw_ghast_calamari', () => {
    e.create('createdelightcore:raw_ghast_calamari')
      .translationKey('item.createdelight.raw_ghast_calamari')
      .food((food) => {
        food.nutrition(1).saturation(1);
      });
  });
  register('createdelightcore:raw_empanada', () => {
    e.create('createdelightcore:raw_empanada')
      .translationKey('item.createdelight.raw_empanada')
      .food((food) => {
        food.nutrition(4).saturation(0.25);
      });
  });
  register('createdelightcore:oat_bread', () => {
    e.create('createdelightcore:oat_bread')
      .translationKey('item.createdelight.oat_bread')
      .food((food) => {
        food.nutrition(5).saturation(0.5).effect('minecraft:regeneration', 60, 1, 1.0);
      });
  });
  register('createdelightcore:corn_flour', () => {
    e.create('createdelightcore:corn_flour').translationKey('item.createdelight.corn_flour');
  });
  register('createdelightcore:salami', () => {
    e.create('createdelightcore:salami')
      .translationKey('item.createdelight.salami')
      .food((food) => {
        food.nutrition(6).saturation(0.7).effect('farmersdelight:nourishment', 600, 1, 1.0);
      });
  });
  register('createdelightcore:raw_potato_pancake', () => {
    e.create('createdelightcore:raw_potato_pancake')
      .translationKey('item.createdelight.raw_potato_pancake')
      .food((food) => {
        food.nutrition(2).saturation(0.5);
      });
  });
  register('createdelightcore:wafer_dough', () => {
    e.create('createdelightcore:wafer_dough').translationKey('item.createdelight.wafer_dough');
  });
  register('createdelightcore:braised_intestines_in_brown_sauce', () => {
    e.create('createdelightcore:braised_intestines_in_brown_sauce')
      .rarity('epic')
      .maxStackSize(16)
      .food((f) => {
        f.nutrition(20)
          .saturation(1)
          .effect('farmersdelight:nourishment', 6000, 0, 1.0)
          .eaten((ea) => {
            ea.server.scheduleInTicks(1, (func) => {
              if (!ea.player.isCreative()) {
                if (!ea.player.getInventory().add('minecraft:bowl')) {
                  ea.player.drop('minecraft:bowl', false);
                }
              }
            });
          });
      })
      .translationKey('item.createdelight.braised_intestines_in_brown_sauce');
  });
  register('createdelightcore:boiling_water_cabbage', () => {
    e.create('createdelightcore:boiling_water_cabbage')
      .rarity('uncommon')
      .unstackable()
      .food((food) => {
        food
          .nutrition(8)
          .saturation(0.6)
          .effect('minecraft:resistance', 400, 1, 0.5)
          .effect('farmersdelight:nourishment', 3000, 0, 1.0)
          .eaten((ea) => {
            ea.server.scheduleInTicks(1, (func) => {
              if (!ea.player.isCreative()) {
                if (!ea.player.getInventory().add('minecraft:bowl')) {
                  ea.player.drop('minecraft:bowl', false);
                }
              }
            });
          });
      })
      .translationKey('item.createdelight.boiling_water_cabbage');
  });
  register('createdelightcore:mayo_corn_dog', () => {
    e.create('createdelightcore:mayo_corn_dog')
      .food((food) => {
        food.nutrition(8).saturation(0.6).effect('minecraft:resistance', 200, 0, 1.0);
      })
      .translationKey('item.createdelight.mayo_corn_dog');
  });
  register('createdelightcore:ketchup_corn_dog', () => {
    e.create('createdelightcore:ketchup_corn_dog')
      .food((food) => {
        food.nutrition(8).saturation(0.6).effect('minecraft:fire_resistance', 200, 0, 1.0);
      })
      .translationKey('item.createdelight.ketchup_corn_dog');
  });
  register('createdelightcore:empty_riceball', () => {
    e.create('createdelightcore:empty_riceball')
      .food((food) => {
        food.nutrition(4).saturation(0.6);
      })
      .translationKey('item.createdelight.empty_riceball');
  });
  register('createdelightcore:wrapped_fries_ghasta', () => {
    e.create('createdelightcore:wrapped_fries_ghasta')
      .food((f) => {
        f.nutrition(8)
          .saturation(0.6)
          .eaten((ea) => {
            ea.server.scheduleInTicks(1, (func) => {
              if (!ea.player.isCreative()) {
                if (!ea.player.getInventory().add('create_bic_bit:dirty_paper')) {
                  ea.player.drop('create_bic_bit:dirty_paper', false);
                }
              }
            });
          });
      })
      .translationKey('item.createdelight.wrapped_fries_ghasta');
  });
  register('createdelightcore:enchanted_golden_lantern_fruit', () => {
    e.create('createdelightcore:enchanted_golden_lantern_fruit')
      .texture('trailandtales_delight:item/golden_lantern_fruit')
      .rarity('epic')
      .food((f) => {
        f.nutrition(4)
          .saturation(1.5)
          .effect('minecraft:fire_resistance', 6000, 0, 1.0)
          .effect('minecraft:absorption', 3600, 3, 1.0)
          .effect('minecraft:regeneration', 400, 2, 1.0)
          .effect('minecraft:resistance', 3600, 0, 1.0);
      })
      .glow(true)
      .translationKey('item.createdelight.enchanted_golden_lantern_fruit');
  });
  register('createdelightcore:enchanted_golden_carrot', () => {
    e.create('createdelightcore:enchanted_golden_carrot')
      .texture('minecraft:item/golden_carrot')
      .rarity('rare')
      .food((f) => {
        f.nutrition(6)
          .saturation(1.2)
          .effect('minecraft:saturation', 20, 0, 1.0)
          .effect('farmersdelight:nourishment', 3600, 0, 1.0);
      })
      .glow(true)
      .translationKey('item.createdelight.enchanted_golden_carrot');
  });
  register('createdelightcore:enchanted_golden_lucuma', () => {
    e.create('createdelightcore:enchanted_golden_lucuma')
      .texture('collectorsreap:item/gilded_lucuma')
      .rarity('epic')
      .food((f) => {
        f.nutrition(4)
          .saturation(1.25)
          .effect('collectorsreap:rebound', 4800, 3, 1.0)
          .effect('minecraft:fire_resistance', 6000, 0, 1.0)
          .effect('minecraft:absorption', 3600, 3, 1.0)
          .effect('minecraft:regeneration', 400, 2, 1.0)
          .effect('minecraft:resistance', 3600, 0, 1.0);
      })
      .glow(true)
      .translationKey('item.createdelight.enchanted_golden_lucuma');
  });
  register('createdelightcore:fuel_hotcream', () => {
    e.create('createdelightcore:fuel_hotcream')
      .tag('create:blaze_burner_fuel/special')
      .translationKey('item.createdelight.fuel_hotcream');
  });
  register('createdelightcore:sushi_unrolledroll', () => {
    e.create('createdelightcore:sushi_unrolledroll', 'create:sequenced_assembly');
  });
  register('createdelightcore:incomplete_gunkan', () => {
    e.create('createdelightcore:incomplete_gunkan', 'create:sequenced_assembly').translationKey(
      'item.createdelight.incomplete_gunkan'
    );
  });
  register('createdelightcore:incomplete_nigiri', () => {
    e.create('createdelightcore:incomplete_nigiri', 'create:sequenced_assembly')
      .texture('createdelightcore:item/empty_riceball')
      .translationKey('item.createdelight.incomplete_nigiri');
  });
  register('createdelightcore:incomplete_hosomaki', () => {
    e.create('createdelightcore:incomplete_hosomaki', 'create:sequenced_assembly').translationKey(
      'item.createdelight.incomplete_hosomaki'
    );
  });
  register('createdelightcore:incomplete_futomaki', () => {
    e.create('createdelightcore:incomplete_futomaki', 'create:sequenced_assembly').translationKey(
      'item.createdelight.incomplete_futomaki'
    );
  });
  register('createdelightcore:incomplete_california', () => {
    e.create('createdelightcore:incomplete_california', 'create:sequenced_assembly').translationKey(
      'item.createdelight.incomplete_california'
    );
  });
  register('createdelightcore:incomplete_bullet', () => {
    e.create('createdelightcore:incomplete_bullet')
      .texture('minecraft:item/gunpowder')
      .translationKey('item.createdelight.incomplete_bullet');
  });
  register('createdelightcore:incomplete_layered_magnet', () => {
    e.create(
      'createdelightcore:incomplete_layered_magnet',
      'create:sequenced_assembly'
    ).translationKey('item.createdelight.incomplete_layered_magnet');
  });
  register('createdelightcore:incomplete_alternator', () => {
    e.create('createdelightcore:incomplete_alternator', 'create:sequenced_assembly').translationKey(
      'item.createdelight.incomplete_alternator'
    );
  });
  register('createdelightcore:incomplete_diesel_engine', () => {
    e.create(
      'createdelightcore:incomplete_diesel_engine',
      'create:sequenced_assembly'
    ).translationKey('item.createdelight.incomplete_diesel_engine');
  });
  register('createdelightcore:incomplete_huge_diesel_engine', () => {
    e.create(
      'createdelightcore:incomplete_huge_diesel_engine',
      'create:sequenced_assembly'
    ).translationKey('item.createdelight.incomplete_huge_diesel_engine');
  });
  register('createdelightcore:incomplete_large_diesel_engine', () => {
    e.create(
      'createdelightcore:incomplete_large_diesel_engine',
      'create:sequenced_assembly'
    ).translationKey('item.createdelight.incomplete_large_diesel_engine');
  });
  register('createdelightcore:incomplete_basic_motor', () => {
    e.create(
      'createdelightcore:incomplete_basic_motor',
      'create:sequenced_assembly'
    ).translationKey('item.createdelight.incomplete_basic_motor');
  });
  register('createdelightcore:incomplete_advanced_motor', () => {
    e.create(
      'createdelightcore:incomplete_advanced_motor',
      'create:sequenced_assembly'
    ).translationKey('item.createdelight.incomplete_advanced_motor');
  });
  register('createdelightcore:incomplete_reinforced_motor', () => {
    e.create(
      'createdelightcore:incomplete_reinforced_motor',
      'create:sequenced_assembly'
    ).translationKey('item.createdelight.incomplete_reinforced_motor');
  });
  register('createdelightcore:incomplete_carbon_brushes', () => {
    e.create(
      'createdelightcore:incomplete_carbon_brushes',
      'create:sequenced_assembly'
    ).translationKey('item.createdelight.incomplete_carbon_brushes');
  });
  register('createdelightcore:incomplete_electric_motor', () => {
    e.create(
      'createdelightcore:incomplete_electric_motor',
      'create:sequenced_assembly'
    ).translationKey('item.createdelight.incomplete_electric_motor');
  });
  register('createdelightcore:incompleted_modular_accumulator', () => {
    e.create(
      'createdelightcore:incompleted_modular_accumulator',
      'create:sequenced_assembly'
    ).translationKey('item.createdelight.incompleted_modular_accumulator');
  });
  register('createdelightcore:incomplete_electron_tube', () => {
    e.create(
      'createdelightcore:incomplete_electron_tube',
      'create:sequenced_assembly'
    ).translationKey('item.createdelight.incomplete_electron_tube');
  });
  register('createdelightcore:bleak_electron_tube', () => {
    e.create('createdelightcore:bleak_electron_tube').translationKey(
      'item.createdelight.bleak_electron_tube'
    );
  });
  register('createdelightcore:incomplete_fs_upgrade', () => {
    e.create('createdelightcore:incomplete_fs_upgrade', 'create:sequenced_assembly').translationKey(
      'item.createdelight.incomplete_fs_upgrade'
    );
  });
  register('createdelightcore:incomplete_graviton_tube', () => {
    e.create(
      'createdelightcore:incomplete_graviton_tube',
      'create:sequenced_assembly'
    ).translationKey('item.createdelight.incomplete_graviton_tube');
  });
  register('createdelightcore:guncotton', () => {
    e.create('createdelightcore:guncotton').translationKey('item.createdelight.guncotton');
  });
  register('createdelightcore:order_deliverer_item', () => {
    e.create('createdelightcore:order_deliverer_item').translationKey(
      'item.createdelight.order_deliverer_item'
    );
  });
  register('createdelightcore:order_reputation_certificate', () => {
    e.create('createdelightcore:order_reputation_certificate')
      .unstackable()
      .rarity('uncommon')
      .glow(true)
      .texture('minecraft:item/paper')
      .translationKey('item.createdelight.order_reputation_certificate');
  });
  register('createdelightcore:sigma_man_sword', () => {
    e.create('createdelightcore:sigma_man_sword')
      .texture('minecraft:item/iron_sword')
      .translationKey('item.createdelightcore.sigma_man_sword');
  });
  register('createdelightcore:otherworld_note', () => {
    e.create('createdelightcore:otherworld_note')
      .translationKey('item.createdelight.otherworld_note')
      .rarity('rare');
  });
  register('createdelightcore:universal_press', () => {
    e.create('createdelightcore:universal_press')
      .tag('vintageimprovements:curving_heads')
      .translationKey('item.createdelight.universal_press');
  });
  register('createdelightcore:ultimate_universal_press', () => {
    e.create('createdelightcore:ultimate_universal_press')
      .tag('vintageimprovements:curving_heads')
      .translationKey('item.createdelight.ultimate_universal_press');
  });
  register('createdelightcore:redstone_paste', () => {
    e.create('createdelightcore:redstone_paste')
      .maxDamage(64)
      .translationKey('item.createdelight.redstone_paste')
      .tag('createdelightcore:redstone');
  });
  register('createdelightcore:glowstone_paste', () => {
    e.create('createdelightcore:glowstone_paste')
      .maxDamage(64)
      .translationKey('item.createdelight.glowstone_paste')
      .tag('createdelightcore:glowstone');
  });
  register('createdelightcore:sky_stone_paste', () => {
    e.create('createdelightcore:sky_stone_paste')
      .maxDamage(64)
      .translationKey('item.createdelight.sky_stone_paste')
      .tag('createdelightcore:sky_stone');
  });
  register('createdelightcore:quartz_glass_parts', () => {
    e.create('createdelightcore:quartz_glass_parts')
      .translationKey('item.createdelight.quartz_glass_parts')
      .tag('createdelightcore:quartz_glass');
  });
  register('createdelightcore:quartz_vibrant_glass_parts', () => {
    e.create('createdelightcore:quartz_vibrant_glass_parts')
      .translationKey('item.createdelight.quartz_vibrant_glass_parts')
      .tag('createdelightcore:quartz_vibrant_glass');
  });
  register('createdelightcore:andesite_structure_component', () => {
    e.create('createdelightcore:andesite_structure_component').translationKey(
      'item.createdelight.andesite_structure_component'
    );
  });
  register('createdelightcore:copper_fluid_component', () => {
    e.create('createdelightcore:copper_fluid_component').translationKey(
      'item.createdelight.copper_fluid_component'
    );
  });
  register('createdelightcore:brass_control_component', () => {
    e.create('createdelightcore:brass_control_component').translationKey(
      'item.createdelight.brass_control_component'
    );
  });
  register('createdelightcore:kinetic_transmission_component', () => {
    e.create('createdelightcore:kinetic_transmission_component').translationKey(
      'item.createdelight.kinetic_transmission_component'
    );
  });
  register('createdelightcore:sealed_joint_component', () => {
    e.create('createdelightcore:sealed_joint_component').translationKey(
      'item.createdelight.sealed_joint_component'
    );
  });
  register('createdelightcore:logic_component', () => {
    e.create('createdelightcore:logic_component').translationKey(
      'item.createdelight.logic_component'
    );
  });
  register('createdelightcore:sky_copper_ingot', () => {
    e.create('createdelightcore:sky_copper_ingot')
      .translationKey('item.createdelight.sky_copper_ingot')
      .fireResistant();
  });
  register('createdelightcore:cell_housing_curving_head', () => {
    e.create('createdelightcore:cell_housing_curving_head')
      .translationKey('item.createdelight.cell_housing_curving_head')
      .tag('vintageimprovements:curving_heads');
  });
  register('createdelightcore:magnetic_mechanism', () => {
    e.create('createdelightcore:magnetic_mechanism')
      .rarity('uncommon')
      .translationKey('item.createdelight.magnetic_mechanism');
  });
  register('createdelightcore:incomplete_magnetic_mechanism', () => {
    e.create(
      'createdelightcore:incomplete_magnetic_mechanism',
      'create:sequenced_assembly'
    ).translationKey('item.createdelight.incomplete_magnetic_mechanism');
  });
  register('createdelightcore:mars_gemstone_cluster', () => {
    e.create('createdelightcore:mars_gemstone_cluster')
      .rarity('uncommon')
      .translationKey('item.createdelight.mars_gemstone_cluster');
  });
  register('createdelightcore:prospector', () => {
    e.create('createdelightcore:prospector')
      .unstackable()
      .translationKey('item.createdelight.prospector');
  });
  register('createdelightcore:prospector_core', () => {
    e.create('createdelightcore:prospector_core').translationKey(
      'item.createdelight.prospector_core'
    );
  });
  register('createdelightcore:phase_transition_iron', () => {
    e.create('createdelightcore:phase_transition_iron').translationKey(
      'item.createdelight.phase_transition_iron'
    );
  });
  register('createdelightcore:mmd_diamond', () => {
    e.create('createdelightcore:mmd_diamond')
      .translationKey('item.createdelight.mmd_diamond')
      .tag('c:gems/diamond');
  });
  register('createdelightcore:incomplete_paper', () => {
    e.create('createdelightcore:incomplete_paper').translationKey(
      'item.createdelight.incomplete_paper'
    );
  });
  register('createdelightcore:waste_paper', () => {
    e.create('createdelightcore:waste_paper').translationKey('item.createdelight.waste_paper');
  });
  register('createdelightcore:unfinished_leather', () => {
    e.create('createdelightcore:unfinished_leather').translationKey(
      'item.createdelight.unfinished_leather'
    );
  });
  register('createdelightcore:dry_yeast', () => {
    e.create('createdelightcore:dry_yeast').translationKey('item.createdelight.dry_yeast');
  });
  register('createdelightcore:debug_reload_tool', () => {
    e.create('createdelightcore:debug_reload_tool')
      .rarity('epic')
      .texture('minecraft:item/stick')
      .translationKey('item.createdelight.debug_reload_tool');
  });
  register('createdelightcore:debug_info_tool', () => {
    e.create('createdelightcore:debug_info_tool')
      .rarity('epic')
      .texture('minecraft:item/stick')
      .translationKey('item.createdelight.debug_info_tool');
  });
  register('createdelightcore:steel_sheet', () => {
    e.create('createdelightcore:steel_sheet')
      .tag('c:plates')
      .tag('c:plates/steel')
      .translationKey('item.createdelight.steel_sheet');
  });
  register('createdelightcore:blood_collection_device', () => {
    e.create('createdelightcore:blood_collection_device').translationKey(
      'item.createdelight.blood_collection_device'
    );
  });
  register('createdelightcore:needle', () => {
    e.create('createdelightcore:needle').translationKey('item.createdelight.needle');
  });
  register('createdelightcore:quality_absorber', () => {
    e.create('createdelightcore:quality_absorber')
      .useDuration((item) => 20)
      .translationKey('item.createdelight.quality_absorber');
  });
  register('createdelightcore:life_matter', () => {
    e.create('createdelightcore:life_matter')
      .texture('minecraft:item/ghast_tear')
      .translationKey('item.createdelight.life_matter');
  });
  register('createdelightcore:quality_harvest_calibrator_tier_1', () => {
    e.create('createdelightcore:quality_harvest_calibrator_tier_1')
      .texture('create:item/precision_mechanism')
      .rarity('uncommon')
      .translationKey('item.createdelight.quality_harvest_calibrator_tier_1');
  });
  register('createdelightcore:quality_harvest_calibrator_tier_2', () => {
    e.create('createdelightcore:quality_harvest_calibrator_tier_2')
      .texture('create:item/precision_mechanism')
      .rarity('rare')
      .translationKey('item.createdelight.quality_harvest_calibrator_tier_2');
  });
  register('createdelightcore:quality_harvest_calibrator_tier_3', () => {
    e.create('createdelightcore:quality_harvest_calibrator_tier_3')
      .texture('create:item/precision_mechanism')
      .rarity('epic')
      .translationKey('item.createdelight.quality_harvest_calibrator_tier_3');
  });
  register('createdelightcore:unactivated_crystalline_flower', () => {
    e.create('createdelightcore:unactivated_crystalline_flower')
      .parentModel('the_bumblezone:item/crystalline_flower')
      .color((item, num) => Color.GRAY)
      .translationKey('item.createdelight.unactivated_crystalline_flower');
  });
  register('createdelightcore:order', () => {
    e.create('createdelightcore:order').translationKey('item.createdelight.order');
  });
  register('createdelightcore:unopened_order', () => {
    e.create('createdelightcore:unopened_order').translationKey(
      'item.createdelight.unopened_order'
    );
  });
  register('createdelightcore:order_seal', () => {
    e.create('createdelightcore:order_seal')
      .texture('minecraft:item/name_tag')
      .translationKey('item.createdelight.order_seal');
  });
  register('createdelightcore:order_clause', () => {
    e.create('createdelightcore:order_clause')
      .texture('minecraft:item/paper')
      .translationKey('item.createdelight.order_clause');
  });
  register('createdelightcore:dread_heart', () => {
    e.create('createdelightcore:dread_heart')
      .rarity('epic')
      .translationKey('item.createdelight.dread_heart');
  });
  register('createdelightcore:devil_eye', () => {
    e.create('createdelightcore:devil_eye')
      .rarity('epic')
      .translationKey('item.createdelight.devil_eye');
  });
  register('createdelightcore:forged_steel_ingot', () => {
    e.create('createdelightcore:forged_steel_ingot')
      .tag('c:ingots')
      .tag('c:ingots/forged_steel')
      .translationKey('item.createdelight.forged_steel_ingot');
  });
  register('createdelightcore:forged_steel_sheet', () => {
    e.create('createdelightcore:forged_steel_sheet').translationKey(
      'item.createdelight.forged_steel_sheet'
    );
  });
  register('createdelightcore:demonic_codex', () => {
    e.create('createdelightcore:demonic_codex')
      .rarity('epic')
      .translationKey('item.createdelight.demonic_codex');
  });
  register('createdelightcore:dread_upgrade_smithing_template', () => {
    e.create('createdelightcore:dread_upgrade_smithing_template', 'smithing_template')
      .armorIcons()
      .ingotIcon();
  });
  register('blackknightarmor:knight_upgrade_smithing_template', () => {
    e.create('blackknightarmor:knight_upgrade_smithing_template', 'smithing_template')
      .armorIcons()
      .ingotIcon()
      .texture('blackknightarmor:item/knight_upgrade_smithing_template');
  });
  register('createdelightcore:red_velvet_cake_mold_filled', () => {
    e.create('createdelightcore:red_velvet_cake_mold_filled').translationKey(
      'item.createdelight.red_velvet_cake_mold_filled'
    );
  });
  register('createdelightcore:red_velvet_cake_mold_baked', () => {
    e.create('createdelightcore:red_velvet_cake_mold_baked').translationKey(
      'item.createdelight.red_velvet_cake_mold_baked'
    );
  });
});
