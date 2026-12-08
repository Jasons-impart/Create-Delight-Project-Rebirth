// priority: 800
// 由 CDR 创造标签移植
try {
  // 物品栏分类
  StartupEvents.modifyCreativeTab('createdelightcore:food', (e) => {
    const add = (arr) =>
      global.cdTabAdd(
        e,
        arr.filter((i) => global.itemStackExists(i))
      );
    //食物
    add([
      // 原材料
      'createdelightcore:corn_flour',
      'createdelightcore:butter',
      // 面团及其直接产物
      'createdelightcore:dry_yeast',
      'createdelightcore:oil_dough',
      'createdelightcore:wafer_dough',
      'createdelightcore:puff_pastry',
      'createdelightcore:board_noodles',
      'createdelightcore:vermicelli',
      // 未烤制的派
      'createdelightcore:raw_pie_crust',
      'createdelightcore:unbake_chorus_fruit_pie',
      'createdelightcore:unbake_apple_pie',
      'createdelightcore:unbake_sweet_berry_cheesecake',
      'createdelightcore:unbake_chocolate_pie',
      'createdelightcore:unbake_rose_hip_pie',
      'createdelightcore:unbake_lime_pie',
      'createdelightcore:unbake_pinenut_pie',
      'createdelightcore:unbake_cherry_cheese_pie',
      'createdelightcore:unbake_tarte_lune',
      'createdelightcore:unbake_spider_pie',
      'createdelightcore:unbake_sculk_tart',
      'createdelightcore:unbake_tectonic_cheesecake',
      'createdelightcore:unbake_water_pie',
      'createdelightcore:unbake_stargazy_pie',
      'createdelightcore:unbake_portobello_quiche',
      'createdelightcore:unbake_quiche_lorraine',
      'createdelightcore:unbake_pineapple_pie',
      'createdelightcore:unbake_durian_pie',
      // 曲奇面团
      'createdelightcore:persimmon_cookie_dough',
      'createdelightcore:lemon_cookie_dough',
      'createdelightcore:oatmeal_cookie_dough',
      'createdelightcore:green_tea_cookie_dough',
      'createdelightcore:cranberry_cookie_dough',
      'createdelightcore:bayberry_cookie_dough',
      'createdelightcore:chocolate_cookie_dough',
      'createdelightcore:honey_cookie_dough',
      'createdelightcore:sweet_berry_cookie_dough',
      'createdelightcore:lime_cookie_dough',
      'createdelightcore:chorus_cookie_dough',
      'createdelightcore:star_cookie_dough',
      'createdelightcore:herbal_cookie_dough',
      'createdelightcore:paw_cookie_dough',
      'createdelightcore:bat_cookie_dough',
      // 未烤制玛芬
      'createdelightcore:unbaked_red_velvet_cupcake',
      'createdelightcore:unbaked_mixed_berry_muffin',
      'createdelightcore:unbaked_chocolate_pumpkin_muffin',
      'createdelightcore:unbaked_blueberry_muffin',
      'createdelightcore:unbaked_cranberry_muffin',
      'createdelightcore:unbaked_monster_muffin',
      // 生食物
      'createdelightcore:raw_empanada',
      'createdelightcore:raw_calamari',
      'createdelightcore:raw_ghast_calamari',
      'createdelightcore:raw_potato_pancake',
      // 红丝绒蛋糕相关
      'createdelightcore:red_velvet_cake_mold_filled',
      'createdelightcore:red_velvet_cake_mold_baked',
      // 食物
      'createdelightcore:wrapped_fries_ghasta',
      'createdelightcore:oat_bread',
      'createdelightcore:ketchup_corn_dog',
      'createdelightcore:mayo_corn_dog',
      'createdelightcore:salami',
      'createdelightcore:deep_sea_sushi_roll_slice',
      'createdelightcore:fugu_roll',
      'createdelightcore:radgill_sushi',
      'createdelightcore:empty_riceball',
      'createdelightcore:yorkshire_pudding_and_beef',
      'createdelightcore:boiling_water_cabbage',
      'createdelightcore:braised_intestines_in_brown_sauce',
      'createdelightcore:empty_popsicle',
      'createdelightcore:enchanted_golden_lantern_fruit',
      'createdelightcore:enchanted_golden_carrot',
      'createdelightcore:enchanted_golden_lucuma',
    ]);
  });
  StartupEvents.modifyCreativeTab('createdelightcore:misc', (e) => {
    const add = (arr) =>
      global.cdTabAdd(
        e,
        arr.filter((i) => global.itemStackExists(i))
      );
    add([
      // 矿物
      'createdelightcore:enriched_sky_stone_block',
      // 金属锭
      'createdelightcore:sky_copper_ingot',
      // 金属板
      'createdelightcore:forged_steel_ingot',
      'createdelightcore:forged_steel_sheet',
      'createdelightcore:steel_sheet',
      'createdelightcore:andesite_alloy_nugget',
      // 板材
      'createdelightcore:carbon_plate',
      // 粉碎粗金属
      'createdelightcore:crushed_raw_titanium',
      // 污浊粉末
      'createdelightcore:dirty_tin_dust',
      'createdelightcore:dirty_silver_dust',
      'createdelightcore:dirty_titanium_dust',
      // 洁净粉末
      'createdelightcore:tin_dust',
      'createdelightcore:silver_dust',
      'createdelightcore:titanium_dust',
      // 铀
      'createdelightcore:uranium_dust',
      'createdelightcore:enriched_uraniumdust',
      'createdelightcore:depleted_uranium_dust',
      //石墨粉
      'createdelightcore:carbon_dust',
      // 杂项
      'createdelightcore:mmd_diamond',
      'createdelightcore:phase_transition_iron',
      'createdelightcore:fuel_hotcream',
      'createdelightcore:blood_collection_device',
      'createdelightcore:needle',
      'createdelightcore:dread_upgrade_smithing_template',
      'createdelightcore:guncotton',
      'createdelightcore:graycotton_seed',
      // 构件
      'createdelightcore:magnetic_mechanism',
      //外壳
      'createdelightcore:iron_casing',
      'createdelightcore:space_casing',
      'createdelightcore:sky_steel_casing',
      // 杂项
      'createdelightcore:incomplete_paper',
      'createdelightcore:waste_paper',
      // 基因种子
      'createdelightcore:unfinished_leather',
      'createdelightcore:life_matter',
      'createdelightcore:quality_harvest_calibrator_tier_1',
      'createdelightcore:quality_harvest_calibrator_tier_2',
      'createdelightcore:quality_harvest_calibrator_tier_3',
      'createdelightcore:inferior_genetic_seed',
      'createdelightcore:normal_genetic_seed',
      'createdelightcore:refined_genetic_seed',
      'createdelightcore:pure_genetic_seed',
      'createdelightcore:flawless_genetic_seed',
      // 盔甲
      'createdelightcore:air_helmet',
      'createdelightcore:air_chestplate',
      'createdelightcore:air_leggings',
      'createdelightcore:air_boots',
    ]);
  });
  StartupEvents.modifyCreativeTab('createdelightcore:fluid', (e) => {
    const add = (arr) =>
      global.cdTabAdd(
        e,
        arr.filter((i) => global.itemStackExists(i))
      );
    add([
      // 熔融液体
      'createdelightcore:fire_dragon_blood_bucket',
      'createdelightcore:ice_dragon_blood_bucket',
      'createdelightcore:lightning_dragon_blood_bucket',
      'createdelightcore:end_dragon_blood_bucket',
      // 工业大生产液体
      'createdelightcore:cryo_fuel_bucket',
      'createdelightcore:fuel_mixtures_bucket',
      'createdelightcore:sky_solution_bucket',
      'createdelightcore:spent_liquor_bucket',
      'createdelightcore:unfermented_paper_pulp_bucket',
      'createdelightcore:paper_pulp_bucket',
      'createdelightcore:light_crude_oil_bucket',
      'createdelightcore:ethylene_fluid_bucket',
      'createdelightcore:lubricating_oil_bucket',
      'createdelightcore:ice_lubricating_oil_bucket',
      // 气体桶
      'createdelightcore:radon_bucket',
      // 食物相关流体
      'createdelightcore:cake_batter_bucket',
      'createdelightcore:blaze_cake_batter_bucket',
      'createdelightcore:frost_cake_batter_bucket',
      'createdelightcore:experience_cake_batter_bucket',
      'createdelightcore:red_velvet_cake_batter_bucket',
      'createdelightcore:egg_yolk_bucket',
      'createdelightcore:egg_tart_fluid_bucket',
      'createdelightcore:artificial_egg_yolk_bucket',
      'createdelightcore:soya_milk_bucket',
      'createdelightcore:nut_milk_bucket',
      'createdelightcore:vinegar_bucket',
      'createdelightcore:yeast_bucket',
      'createdelightcore:radpop_fluid_bucket',
      'createdelightcore:green_soylent_bucket',
      // 特殊流体
      'createdelightcore:malice_solution_bucket',
    ]);
  });
  StartupEvents.registry('creative_mode_tab', (e) => {
    e.create('createdelightcore:machine')
      .translationKey('itemGroup.createdelight.machine')
      .icon(() => Item.of('createdelightcore:centrifuge_rotor'))
      .content(() => [
        'mbd2:mbd_gadgets',
        'createdelightcore:andesite_structure_component',
        'createdelightcore:copper_fluid_component',
        'createdelightcore:brass_control_component',
        'createdelightcore:kinetic_transmission_component',
        'createdelightcore:sealed_joint_component',
        'createdelightcore:logic_component',
        'createdelightcore:order_deliverer_item',
        'createdelightcore:order_reputation_certificate',
        'createdelightcore:quality_absorber',
        'createdelightcore:life_matter_injector',
        'createdelightcore:order',
        'createdelightcore:unopened_order',
        'createdelightcore:order_seal',
        'createdelightcore:order_seal',
        'createdelightcore:order_seal',
        'createdelightcore:order_seal',
        'createdelightcore:order_seal',
        'createdelightcore:order_seal',
        'createdelightcore:order_seal',
        'createdelightcore:order_seal',
        'createdelightcore:order_clause',
        'createdelightcore:order_clause',
        'createdelightcore:order_clause',
        'createdelightcore:order_clause',
        'createdelightcore:order_clause',
        'createdelightcore:order_clause',
        'createdelightcore:order_clause',
        'createdelightcore:order_clause',
        'createdelightcore:order_clause',
        'createdelightcore:order_clause',
        'createdelightcore:order_clause',
      ]);
  });
} catch (err) {
  console.warn('[创造标签跳过] ' + err);
}
