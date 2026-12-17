// priority: 900
// 由 CDR main 自动提取的增量（Cave Delight）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(
    [
      'cavesdelight:nutrient_bar',
      'bakeries:flour',
      'createdelightcore:soya_milk',
      'alexscavesup:sulfur_dust',
    ],
    () => {
      e.recipes.create.compacting('cavesdelight:nutrient_bar', [
        'bakeries:flour',
        Fluid.of('createdelightcore:soya_milk', 50),
        'alexscavesup:sulfur_dust',
      ]);
    }
  );
  run(
    ['createdelightcore:fiddlehead_tea', 'farmersrespite:green_tea', 'alexscavesup:fiddlehead'],
    () => {
      e.recipes.create
        .mixing(Fluid.of('createdelightcore:fiddlehead_tea', 500), [
          Fluid.of('farmersrespite:green_tea', 500),
          'alexscavesup:fiddlehead',
        ])
        .id('createdelightcore:mixing/fiddlehead_tea');
    }
  );
  run(
    ['cavesdelight:fiddlehead_tea', 'createdelightcore:fiddlehead_tea', 'minecraft:glass_bottle'],
    () => {
      e.recipes.create
        .filling('cavesdelight:fiddlehead_tea', [
          Fluid.of('createdelightcore:fiddlehead_tea', 250),
          'minecraft:glass_bottle',
        ])
        .id('createdelightcore:filling/fiddlehead_tea');
    }
  );
  run(
    ['createdelightcore:fiddlehead_tea', 'minecraft:glass_bottle', 'cavesdelight:fiddlehead_tea'],
    () => {
      e.recipes.create
        .emptying(
          [Fluid.of('createdelightcore:fiddlehead_tea', 250), 'minecraft:glass_bottle'],
          'cavesdelight:fiddlehead_tea'
        )
        .id('createdelightcore:emptying/fiddlehead_tea');
    }
  );
  run(['minecraft:copper_ingot', 'minersdelight:copper_cup', 'minecraft:lava'], () => {
    e.recipes.create
      .filling('minecraft:copper_ingot', [
        'minersdelight:copper_cup',
        Fluid.of('minecraft:lava', 1000),
      ])
      .id('createdelightcore:filling/copper_ingot_from_copper_cup');
  });
  run(['createdelightcore:green_soylent', 'create:cardboard', 'alexscavesup:green_soylent'], () => {
    e.recipes.create
      .emptying(
        [Fluid.of('createdelightcore:green_soylent', 500), 'create:cardboard'],
        'alexscavesup:green_soylent'
      )
      .id('createdelightcore:emptying/green_soylent');
  });
  run(
    [
      'cavesdelight:bottle_of_green_soylent',
      'createdelightcore:green_soylent',
      'minecraft:glass_bottle',
    ],
    () => {
      e.recipes.create
        .filling('cavesdelight:bottle_of_green_soylent', [
          Fluid.of('createdelightcore:green_soylent', 250),
          'minecraft:glass_bottle',
        ])
        .id('createdelightcore:filling/bottle_of_green_soylent');
    }
  );
  run(
    ['createdelightcore:radpop_fluid', 'createdelightcore:green_soylent', 'alexscavesup:acid'],
    () => {
      e.recipes.create
        .mixing(Fluid.of('createdelightcore:radpop_fluid', 500), [
          Fluid.of('createdelightcore:green_soylent', 250),
          Fluid.of('alexscavesup:acid', 250),
          '2x minecraft:sugar',
        ])
        .id('createdelightcore:mixing/radpop_fluid');
    }
  );
  run(['cavesdelight:radpop', 'createdelightcore:radpop_fluid', 'minecraft:glass_bottle'], () => {
    e.recipes.create
      .filling('cavesdelight:radpop', [
        Fluid.of('createdelightcore:radpop_fluid', 250),
        'minecraft:glass_bottle',
      ])
      .id('createdelightcore:filling/radpop');
  });
});
