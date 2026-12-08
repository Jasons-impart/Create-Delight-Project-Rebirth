ServerEvents.recipes((e) => {
  /**
   * @param { InputItem_ } input
   * @param { OutputItem_ } output
   * @param { number } time
   */
  function deep_frying(output, input, time) {
    var outId = String(output).replace(/^\d+x\s+/, '');
    // 1.21 这里有一批 CDR 时代的物品已经不存在（fried_dumpling 等），
    // 不守卫的话会连带 create:mixing / create_bic_bit:deep_frying 一起报错。
    if (typeof global.itemExists === 'function' && !global.itemExists(outId)) {
      // 缺失物品：静默跳过（CDPR 未安装对应模组）
      return;
    }
    let name = outId.split(':')[1];
    // 1.21 的 DeepFryingRecipe 是 CookingRecipe 系（group/category/ingredient/result/exp/time），
    // KubeJS 的构建器找不到对应重载，直接写 JSON。
    e.custom({
      type: 'casualnessdelight:deep_frying',
      ingredient: cd_item_in(input),
      result: { id: outId, count: 1 },
      experience: 0.35,
      cookingtime: time || 100,
    }).id(`createdelightcore:deep_frying/${name}`);
    // Create 系构建器的 results 必须是 ItemStack，裸字符串会被判成非法类型
    e.recipes.create
      .mixing(Item.of(outId), ['butchercraft:lard', input])
      .heatRequirement('heated')
      .id(`createdelightcore:animal_frying/${name}`);
    e.recipes.create_bic_bit
      .deep_frying(Item.of(outId), [Fluid.of('createdieselgenerators:plant_oil', 25), input])
      .heatRequirement('heated')
      .id(`createdelightcore:plant_frying/${name}`);
  }

  remove_recipes_id(e, [
    'casualnessdelight:crafting_shaped/deep_frying_pan',
    'create_deepfried:mixing/raw_chicken_nuggets',
    'dungeonsdelight:fried_ghast_calamari_from_smoking',
    'cosmopolitan:farmersdelight/frying/fiddlehead_tempura_from_deep_frying',
  ]);

  // 油炸锅
  e.recipes.minecraft
    .crafting_shaped('casualnessdelight:deep_frying_pan', ['AB ', 'CDC', 'CCC'], {
      A: 'minecraft:brick',
      B: 'minecraft:iron_bars',
      C: '#c:plates/iron',
      D: '#c:animal_oil',
    })
    .id('createdelightcore:crafting_shaped_animal/deep_frying_pan');
  e.recipes.minecraft
    .crafting_shaped('casualnessdelight:deep_frying_pan', ['AB ', 'CDC', 'CCC'], {
      A: 'minecraft:brick',
      B: 'minecraft:iron_bars',
      C: '#c:plates/iron',
      D: 'createdieselgenerators:plant_oil_bucket',
    })
    .id('createdelightcore:crafting_shaped_plant/deep_frying_pan');
  // 炸
  deep_frying('casualnessdelight:potato_chip', 'casualnessdelight:potato_slice', 100);
  deep_frying('casualnessdelight:fried_fish', 'createdelightcore:unfried_fish', 100);
  deep_frying('casualnessdelight:tonkatsu', 'createdelightcore:unfried_tonkatsu', 100);
  deep_frying(
    'casualnessdelight:fried_chicken_chip',
    'createdelightcore:unfried_chicken_chip',
    100
  );
  deep_frying('casualnessdelight:spring_roll', 'casualnessdelight:raw_spring_roll', 100);
  deep_frying('casualnessdelight:fried_dumpling', 'casualnessdelight:raw_fried_dumpling', 100);
  deep_frying('create_bic_bit:fries', 'create_bic_bit:raw_fries', 100);
  deep_frying('frycooks_delight:fried_potato', 'createdelightcore:unfried_potato', 100);
  deep_frying('frycooks_delight:fried_chicken_leg', 'createdelightcore:unfried_chicken_leg', 100);
  deep_frying('create_deepfried:donut', 'create_deepfried:raw_donut', 100);
  deep_frying('create_deepfried:onion_rings', 'create_deepfried:raw_onion_rings', 100);
  deep_frying('create_bic_bit:cheese_souffle', 'create_bic_bit:raw_cheese_souffle', 100);
  deep_frying('create_bic_bit:kroket', 'create_bic_bit:raw_kroket', 100);
  deep_frying('create_bic_bit:eggball', 'create_bic_bit:raw_eggball', 100);
  deep_frying('create_bic_bit:frikandel', 'create_bic_bit:raw_frikandel', 100);
  // TODO：直接加上会导致配方id冲突，因为原本输入产物写的有误就没生效，所以干脆先注释掉后面再修
  // deep_frying('create_bic_bit:fries', 'casualnessdelight:potato_slice', 100)
  deep_frying('create_bic_bit:churros', 'create_bic_bit:raw_churros', 100);
  deep_frying('create_deepfried:panzerotto', 'create_deepfried:raw_panzerotto', 100);
  deep_frying('create_deepfried:blooming_onion', 'farmersdelight:onion', 100);
  deep_frying('create_deepfried:fried_chicken', 'minecraft:chicken', 100);
  deep_frying('create_deepfried:yuca_fries', 'createcafe:cassava_root', 100);
  deep_frying('create_deepfried:apfelkuchle', 'someassemblyrequired:apple_slices', 100);
  deep_frying('create_deepfried:tempura', 'create_deepfried:raw_tempura', 100);
  deep_frying('cosmopolitan:fiddlehead_tempura', 'alexscavesup:fiddlehead', 100);
  deep_frying('create_deepfried:berliner', 'create_bic_bit:sweet_dough', 100);
  deep_frying('create_deepfried:deepfried_chocolate_bar', 'create:bar_of_chocolate', 100);
  deep_frying('create_deepfried:calamari', 'createdelightcore:unfried_calamari', 100);
  deep_frying('create_bic_bit:bitterballen', 'create_bic_bit:raw_bitterballen', 100);
  deep_frying('create_bic_bit:oliebollen', 'ratatouille:salty_dough', 100);
  deep_frying('youkaishomecoming:oily_bean_curd', 'youkaishomecoming:tofu', 100);
  deep_frying('oceanic_delight:fried_shrimp', 'createdelightcore:unfried_shrimp', 100);
  deep_frying('create_bic_bit:enderball', 'minecraft:ender_pearl', 100);
  deep_frying('create_deepfried:corn_dog', 'create_deepfried:raw_corn_dog', 100);
  deep_frying('mynethersdelight:fries_ghasta', 'mynethersdelight:ghasta', 100);
  deep_frying('dungeonsdelight:fried_ghast_calamari', 'createdelightcore:raw_ghast_calamari', 100);
  deep_frying('cosmopolitan:potato_pancakes', 'createdelightcore:raw_potato_pancake', 100);
  deep_frying('create_deepfried:arancini', 'create_deepfried:raw_arancini', 100);
  e.recipes.kubejs
    .shapeless('casualnessdelight:fish_and_chips', [
      'vintagedelight:salt_dust',
      'casualnessdelight:fried_fish',
      '2x create_bic_bit:fries',
      'minecraft:bowl',
    ])
    .id('createdelightcore:cooking/fish_and_chips');
  deep_frying('culturaldelights:empanada', 'createdelightcore:raw_empanada', 100);
  // 生暴辣疣猪兽排
  e.recipes.farmersdelight
    .cooking(
      'meals',
      [
        'mynethersdelight:hoglin_loin',
        'farmersdelight:wheat_dough',
        'minecraft:milk_bucket',
        'minecraft:egg',
      ],
      'mynethersdelight:fried_hoglin_chop',
      1.0,
      400
    )
    .id('createdelightcore:cooking/fried_hoglin_chop');
  // 生大炸饺
  e.replaceInput(
    { id: 'casualnessdelight:crafting_shaped/raw_fried_dumpling' },
    'minecraft:porkchop',
    '#c:meat/raw'
  );
  // 生炸鸡，炸鱼，炸猪排
  e.recipes.create
    .mixing('createdelightcore:unfried_fish', [
      '#minecraft:fishes',
      'bakeries:flour',
      FluidIngredients('c:egg_yolk', 100),
    ])
    .id('createdelightcore:mixing/raw_fish');
  e.recipes.create
    .mixing('createdelightcore:unfried_tonkatsu', [
      'minecraft:porkchop',
      'bakeries:flour',
      FluidIngredients('c:egg_yolk', 100),
    ])
    .id('createdelightcore:mixing/raw_tonkatsu');
  e.recipes.create
    .mixing('createdelightcore:unfried_chicken_chip', [
      'butchercraft:chicken_breast',
      'bakeries:flour',
      FluidIngredients('c:egg_yolk', 100),
    ])
    .id('createdelightcore:mixing/raw_chicken_chip');
  e.recipes.create
    .mixing('createdelightcore:raw_ghast_calamari', [
      'dungeonsdelight:ghast_calamari',
      'bakeries:flour',
      FluidIngredients('c:egg_yolk', 100),
    ])
    .id('createdelightcore:mixing/raw_ghast_calamari');
  // 玉米热狗
  e.recipes.create
    .mixing('create_deepfried:raw_corn_dog', [
      'minecraft:stick',
      '#c:sausage/raw',
      'createdelightcore:corn_flour',
      Fluid.of('minecraft:water', 50),
    ])
    .id('createdelightcore:mixing/raw_corn_dog');

  // 以下 3 条原在 _cdr_delta_migrated.js，合并于此（其余条目与本文件重复，已删）
  if (global.cdrHasItem('casualnessdelight:raw_gluten')) {
    e.recipes.create
      .mixing('casualnessdelight:raw_gluten', ['#c:doughs', Fluid.of('minecraft:water', 500)])
      .id('createdelightcore:mixing/raw_gluten');
  }
  if (global.cdrHasItem('casualnessdelight:raw_spring_roll')) {
    e.recipes.kubejs
      .shapeless('casualnessdelight:raw_spring_roll', [
        '#c:meat/processed/raw',
        '#c:doughs',
        'farmersdelight:cabbage',
      ])
      .id('createdelightcore:crafting_shaped/raw_spring_roll');
  }
  if (
    global.cdrHasItem('casualnessdelight:raw_cabbage_bobo_chicken') &&
    global.cdrHasItem('casualnessdelight:raw_potato_bobo_chicken') &&
    global.cdrHasItem('casualnessdelight:raw_chicken_bobo_chicken')
  ) {
    e.recipes.farmersdelight
      .cooking(
        'meals',
        [
          'casualnessdelight:raw_cabbage_bobo_chicken',
          'casualnessdelight:raw_cabbage_bobo_chicken',
          'casualnessdelight:raw_potato_bobo_chicken',
          'casualnessdelight:raw_potato_bobo_chicken',
          'casualnessdelight:raw_chicken_bobo_chicken',
          'casualnessdelight:raw_chicken_bobo_chicken',
        ],
        'casualnessdelight:bobo_chicken',
        0.0,
        200,
        'farmersdelight:tomato_sauce'
      )
      .id('casualnessdelight:cooking/bobo_chicken');
  }
});
