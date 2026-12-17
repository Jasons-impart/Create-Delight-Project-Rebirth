ServerEvents.tags('item', (e) => {
  (e.add('c:fruits/durian', ['fruitsdelight:durian_flesh']),
    e.add('c:fruits/apple', ['minecraft:apple']),
    e.add('c:fruits/pumpkin_slice', ['farmersdelight:pumpkin_slice']));
  e.add('c:fruits/sweet_berries', ['minecraft:sweet_berries']);
  (e.add('c:fruits/melon_slice', ['minecraft:melon_slice']),
    e.add('c:cafe/oreo_crushed', ['createcafe:oreo_crushed']));
});
ServerEvents.recipes((e) => {
  remove_recipes_id(e, [
    'createcafe:mixing/vanilla_tea_mixing2',
    'createcafe:mixing/avocado_tea_mixing3',
  ]);
  let milk_teas = [
    ['#c:fruits/fig', 'farmersrespite:green_tea', 'createcafe:fig_tea'],
    ['#c:fruits/grape', 'farmersrespite:green_tea', 'createcafe:grape_tea'],
    ['#c:fruits/blood_orange', 'farmersrespite:green_tea', 'createcafe:blood_tea'],
    ['#c:fruits/pineapple', 'farmersrespite:green_tea', 'createcafe:pineapple_tea'],
    ['#c:fruits/apple', 'farmersrespite:green_tea', 'createcafe:apple_tea'],
    ['#c:fruits/lemon', 'farmersrespite:green_tea', 'createcafe:lemon_tea'],
    ['#c:fruits/melon_slice', 'farmersrespite:green_tea', 'createcafe:watermelon_tea'],
    ['#c:fruits/lime', 'farmersrespite:green_tea', 'createcafe:lime_tea'],
    ['#c:fruits/pumpkin_slice', 'farmersrespite:yellow_tea', 'createcafe:pumpkin_tea'],
    ['#c:fruits/kiwi', 'farmersrespite:yellow_tea', 'createcafe:kiwi_tea'],
    ['#c:fruits/orange', 'farmersrespite:yellow_tea', 'createcafe:orange_tea'],
    ['#c:fruits/persimmon', 'farmersrespite:yellow_tea', 'createcafe:persimmon_tea'],
    ['#c:fruits/lychee', 'farmersrespite:yellow_tea', 'createcafe:lychee_tea'],
    ['#c:fruits/durian', 'farmersrespite:yellow_tea', 'createcafe:durian_tea'],
    ['#neapolitan:vanilla', 'farmersrespite:black_tea', 'createcafe:vanilla_tea'],
    ['#culturaldelights:avocados', 'farmersrespite:black_tea', 'createcafe:avocado_tea'],
    ['#c:fruits/mango', 'farmersrespite:black_tea', 'createcafe:mango_tea'],
    ['#c:fruits/peach', 'farmersrespite:black_tea', 'createcafe:peach_tea'],
    ['#c:fruits/blueberry', 'farmersrespite:black_tea', 'createcafe:blueberry_tea'],
    ['#c:fruits/sweet_berries', 'farmersrespite:black_tea', 'createcafe:sweetberry_tea'],
    ['#c:fruits/banana', 'farmersrespite:black_tea', 'createcafe:banana_tea'],
    ['#c:fruits/cherry', 'farmersrespite:black_tea', 'createcafe:cherry_tea'],
    ['#c:cafe/oreo_crushed', 'farmersrespite:black_tea', 'createcafe:oreo_tea'],
    [
      '#c:chorus_fruits',
      'farmersrespite:black_tea',
      'create_central_kitchen:chorus_fruit_milk_tea',
    ],
    ['#c:fruits/strawberry', 'farmersrespite:black_tea', 'createcafe:strawberry_tea'],
    ['#c:fruits/pomegranate', 'farmersrespite:black_tea', 'createcafe:pomegranate_tea'],
    ['#c:fruits/coconut', 'farmersrespite:black_tea', 'createcafe:coconut_tea'],
  ];
  milk_teas.forEach((milk_tea) => {
    // 1.21 侧对应流体/水果标签不存在时跳过，避免配方解析报错
    if (!cd_tag_ok(milk_tea[0])) return;
    if (!global.fluidExists(milk_tea[2]) || !global.fluidExists(milk_tea[1])) return;
    // 1.21 Create 混合器最多 2 个流体输入，产物流体不能再走 builder，直接写原始 JSON
    e.custom({
      type: 'create:mixing',
      ingredients: [
        cd_item_in(milk_tea[0]),
        cd_item_in('minecraft:sugar'),
        { type: 'fluid_tag', fluid_tag: 'c:milk', amount: 200 },
        cd_fluid_in(milk_tea[1], 100),
      ],
      results: [cd_fluid_out(milk_tea[2], 500)],
      processing_time: 200,
    }).id(`createcafe:mixing/${milk_tea[2].split(':')[1]}_mixing`);
  });
});
