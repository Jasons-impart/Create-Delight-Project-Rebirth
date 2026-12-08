ServerEvents.tags('item', (e) => {
  e.add('supplementaries:cookies', [
    'vintagedelight:oatmeal_cookie',
    'fruitsdelight:persimmon_cookie',
    'fruitsdelight:lemon_cookie',
    'fruitsdelight:cranberry_cookie',
    'fruitsdelight:bayberry_cookie',
  ]);
});

ServerEvents.recipes((e) => {
  remove_recipes_id(e, [
    'quark:tweaks/crafting/utility/bent/cookie',
    'minecraft:cookie',
    'create_central_kitchen:compacting/cookie',
    'fruitsdelight:persimmon_cookie',
    'fruitsdelight:lemon_cookie',
    'fruitsdelight:cranberry_cookie',
    'fruitsdelight:bayberry_cookie',
    'farmersrespite:green_tea_cookie',
    'farmersdelight:honey_cookie',
    'create_central_kitchen:compacting/honey_cookie',
    'farmersdelight:sweet_berry_cookie',
    'create_central_kitchen:compacting/sweet_berry_cookie',
    'minersdelight:bat_cookie',
    'cosmopolitan:farmersdelight/paw_cookie',
    'cosmopolitan:farmersdelight/birch_cookie',
    'cosmopolitan:general/birch_cookie',
    'cavesdelight:star_cookie',
  ]);
  let recipes = [
    [
      '4x createdelightcore:oatmeal_cookie_dough',
      'vintagedelight:raw_oats',
      'vintagedelight:oatmeal_cookie',
    ],
    ['4x createdelightcore:chocolate_cookie_dough', '#c:bars/chocolate', 'minecraft:cookie'],
    [
      '4x createdelightcore:persimmon_cookie_dough',
      'fruitsdelight:dried_persimmon',
      'fruitsdelight:persimmon_cookie',
    ],
    [
      '4x createdelightcore:lemon_cookie_dough',
      'fruitsdelight:lemon_slice',
      'fruitsdelight:lemon_cookie',
    ],
    [
      '4x createdelightcore:cranberry_cookie_dough',
      'fruitsdelight:cranberry',
      'fruitsdelight:cranberry_cookie',
    ],
    [
      '4x createdelightcore:bayberry_cookie_dough',
      'fruitsdelight:bayberry',
      'fruitsdelight:bayberry_cookie',
    ],
    [
      '4x createdelightcore:green_tea_cookie_dough',
      'farmersrespite:green_tea_leaves',
      'farmersrespite:green_tea_cookie',
    ],
    [
      '4x createdelightcore:sweet_berry_cookie_dough',
      'minecraft:sweet_berries',
      'farmersdelight:sweet_berry_cookie',
    ],
    [
      '4x createdelightcore:honey_cookie_dough',
      'minecraft:honeycomb',
      'farmersdelight:honey_cookie',
    ],
    ['4x createdelightcore:lime_cookie_dough', '#c:fruits/lime', 'collectorsreap:lime_cookie'],
    [
      '4x createdelightcore:bat_cookie_dough',
      '#minersdelight:bat_wing',
      'minersdelight:bat_cookie',
    ],
    ['4x createdelightcore:chorus_cookie_dough', '#c:chorus_fruits', 'ends_delight:chorus_cookie'],
    [
      '4x createdelightcore:star_cookie_dough',
      ['alexscavesup:tree_star', 'alexscavesup:pewen_sap'],
      'cavesdelight:star_cookie',
    ],
  ];
  recipes.forEach(([result, input, cookie]) => {
    try {
      const outId = String(result).split(' ').pop();
      if (!cd_item_ok(outId)) return;
      let ingredients = input instanceof Array ? input.slice() : [input];
      ingredients = ingredients.filter(
        (x) => typeof x !== 'string' || (x.charAt(0) === '#' ? cd_tag_ok(x) : cd_item_ok(x))
      );
      if (ingredients.length === 0) return;
      if (cd_tag_ok('#c:animal_oil')) ingredients.push('#c:animal_oil');
      // 流体只通过下面的 neoforge:single 追加，不能再 push 进 items 列表（会序列化成 {id,amount} 非法 item ingredient）
      e.custom({
        type: 'create:mixing',
        ingredients: ingredients
          .map((x) => cd_item_in(x))
          .concat([
            { type: 'neoforge:single', fluid: 'createdelightcore:cake_batter', amount: 100 },
          ]),
        results: [cd_item_out(result)],
        processing_time: 200,
      }).id(`createdelightcore:mixing/${result.split(':')[1]}`);
      baking(e, result.split(' ')[1], cookie, 4, 'food', 100);
    } catch (err) {}
  });
  const { $SuspiciousEffectHolder, $MobEffect, $MobEffects, $ForgeRegistries } =
    global.CDServerJavaClasses;
  function herbalCookieDuration(effect, duration) {
    if (effect.equals($MobEffects.SATURATION) || duration == 1) return 1;
    return Math.floor(duration / 2);
  }
  function herbalCookieData(effect, duration) {
    // 1.21 的物品数据是组件化的，1.20 时代的 Effects NBT 写进自定义物品会被
    // DataComponentWrapper 当成未知组件解析（NPE: type is null），这里不再塞效果数据。
    return null;
  }
  function herbalCookieStack(item, count, data) {
    return data == null ? Item.of(item, count) : Item.of(item, count, data);
  }
  Ingredient.of('#minecraft:small_flowers').stacks.forEach((flowerStack) => {
    const effectHolder = $SuspiciousEffectHolder.tryGet(flowerStack.getItem());
    if (effectHolder == null || typeof effectHolder.getSuspiciousEffect !== 'function') return;
    const flower = flowerStack.id;
    const effect = effectHolder.getSuspiciousEffect();
    const duration = herbalCookieDuration(effect, effectHolder.getEffectDuration());
    const data = herbalCookieData(effect, duration);
    e.recipes.create
      .mixing(herbalCookieStack('createdelightcore:herbal_cookie_dough', 4, data), [
        flower,
        '#c:animal_oil',
        Fluid.of('createdelightcore:cake_batter', 100),
      ])
      .id(`createdelightcore:mixing/herbal_cookie_dough_from_${flower.split(':')[1]}`);
  });
  baking(e, 'createdelightcore:herbal_cookie_dough', 'cosmopolitan:herbal_cookie', 4, 'food', 100);
  //猫爪曲奇
  e.recipes.create
    .mixing('4x createdelightcore:paw_cookie_dough', [
      'cosmopolitan:wheatgrass',
      '#minecraft:fishes',
      Fluid.of('createdelightcore:cake_batter', 100),
    ])
    .id('createdelightcore:mixing/paw_cookie_dough');
  baking(e, 'createdelightcore:paw_cookie_dough', 'cosmopolitan:paw_cookie', 4, 'food', 100);
  //白桦曲奇
  e.recipes.create
    .filling('cosmopolitan:birch_cookie', [
      'minecraft:cookie',
      Fluid.of('cosmopolitan:birch_sap', 250),
    ])
    .id('createdelightcore:general/birch_cookie');
});
// 白桦曲奇清除挖掘疲劳
ItemEvents.foodEaten('cosmopolitan:birch_cookie', (e) => {
  if (e.player.getActiveEffects().toString().search('mining_fatigue') != -1) {
    e.player.removeEffect('minecraft:mining_fatigue');
  }
  return;
});
