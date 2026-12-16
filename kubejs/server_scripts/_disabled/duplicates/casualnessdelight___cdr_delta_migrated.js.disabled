// priority: 900
// 由 CDR main 自动提取的增量（Casualness Delight）。每条配方都做存在性守卫，缺物品时静默跳过。
ServerEvents.recipes((event) => {
  const e = event;
  const run = (ids, fn) => {
    if (!ids.every((id) => !id.includes(':') || global.cdrHasItem(id))) return;
    try {
      fn();
    } catch (err) {
      console.warn('[CDR增量跳过] ' + err);
    }
  };
  run(['casualnessdelight:deep_frying_pan', 'minecraft:brick', 'minecraft:iron_bars'], () => {
    e.recipes.minecraft
      .crafting_shaped('casualnessdelight:deep_frying_pan', ['AB ', 'CDC', 'CCC'], {
        A: 'minecraft:brick',
        B: 'minecraft:iron_bars',
        C: '#c:plates/iron',
        D: '#c:animal_oil',
      })
      .id('createdelightcore:crafting_shaped_animal/deep_frying_pan');
  });
  run(
    [
      'casualnessdelight:deep_frying_pan',
      'minecraft:brick',
      'minecraft:iron_bars',
      'createdieselgenerators:plant_oil_bucket',
    ],
    () => {
      e.recipes.minecraft
        .crafting_shaped('casualnessdelight:deep_frying_pan', ['AB ', 'CDC', 'CCC'], {
          A: 'minecraft:brick',
          B: 'minecraft:iron_bars',
          C: '#c:plates/iron',
          D: 'createdieselgenerators:plant_oil_bucket',
        })
        .id('createdelightcore:crafting_shaped_plant/deep_frying_pan');
    }
  );


  run(['createdelightcore:unfried_fish', 'bakeries:flour', 'c:egg_yolk'], () => {
    e.recipes.create
      .mixing('createdelightcore:unfried_fish', [
        '#minecraft:fishes',
        'bakeries:flour',
        FluidIngredients('c:egg_yolk', 100),
      ])
      .id('createdelightcore:mixing/raw_fish');
  });
  run(
    ['createdelightcore:unfried_tonkatsu', 'minecraft:porkchop', 'bakeries:flour', 'c:egg_yolk'],
    () => {
      e.recipes.create
        .mixing('createdelightcore:unfried_tonkatsu', [
          'minecraft:porkchop',
          'bakeries:flour',
          FluidIngredients('c:egg_yolk', 100),
        ])
        .id('createdelightcore:mixing/raw_tonkatsu');
    }
  );
  run(
    [
      'createdelightcore:unfried_chicken_chip',
      'butchercraft:chicken_breast',
      'bakeries:flour',
      'c:egg_yolk',
    ],
    () => {
      e.recipes.create
        .mixing('createdelightcore:unfried_chicken_chip', [
          'butchercraft:chicken_breast',
          'bakeries:flour',
          FluidIngredients('c:egg_yolk', 100),
        ])
        .id('createdelightcore:mixing/raw_chicken_chip');
    }
  );
  run(
    [
      'createdelightcore:raw_ghast_calamari',
      'dungeonsdelight:ghast_calamari',
      'bakeries:flour',
      'c:egg_yolk',
    ],
    () => {
      e.recipes.create
        .mixing('createdelightcore:raw_ghast_calamari', [
          'dungeonsdelight:ghast_calamari',
          'bakeries:flour',
          FluidIngredients('c:egg_yolk', 100),
        ])
        .id('createdelightcore:mixing/raw_ghast_calamari');
    }
  );
  run(
    [
      'create_deepfried:raw_corn_dog',
      'minecraft:stick',
      'createdelightcore:corn_flour',
      'minecraft:water',
    ],
    () => {
      e.recipes.create
        .mixing('create_deepfried:raw_corn_dog', [
          'minecraft:stick',
          '#c:sausage/raw',
          'createdelightcore:corn_flour',
          Fluid.of('minecraft:water', 50),
        ])
        .id('createdelightcore:mixing/raw_corn_dog');
    }
  );

  run(['casualnessdelight:raw_gluten', 'minecraft:water'], () => {
    e.recipes.create
      .mixing('casualnessdelight:raw_gluten', ['#c:doughs', Fluid.of('minecraft:water', 500)])
      .id('createdelightcore:mixing/raw_gluten');
  });
  run(['casualnessdelight:raw_spring_roll'], () => {
    e.recipes.kubejs
      .shapeless('casualnessdelight:raw_spring_roll', [
        '#c:meat/processed/raw',
        '#c:doughs',
        'farmersdelight:cabbage',
      ])
      .id('createdelightcore:crafting_shaped/raw_spring_roll');
  });
  run(
    [
      'casualnessdelight:raw_cabbage_bobo_chicken',
      'casualnessdelight:raw_potato_bobo_chicken',
      'casualnessdelight:raw_chicken_bobo_chicken',
      'casualnessdelight:bobo_chicken',
      'farmersdelight:tomato_sauce',
    ],
    () => {
      e.recipes.farmersdelight
        .cooking('meals', [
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
  );
});
