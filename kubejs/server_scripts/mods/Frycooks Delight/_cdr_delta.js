// priority: 900
// 由 CDR main 自动提取的增量（Frycooks Delight）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['createdieselgenerators:plant_oil'], () => {
    e.recipes.create
      .compacting(
        Fluid.of('createdieselgenerators:plant_oil', 500),
        '2x frycooks_delight:canola_seeds'
      )
      .id('createdelightcore:compacting/plant_oil_from_canola_seeds');
  });
  run(['createdieselgenerators:plant_oil'], () => {
    e.recipes.create
      .compacting(
        Fluid.of('createdieselgenerators:plant_oil', 500),
        '2x vintagedelight:roasted_peanut'
      )
      .id('createdelightcore:compacting/plant_oil_from_peanut');
  });
  run(
    ['createdelightcore:unfried_potato', 'minecraft:potato', 'bakeries:flour', 'minecraft:water'],
    () => {
      e.recipes.create
        .mixing('createdelightcore:unfried_potato', [
          'minecraft:potato',
          'bakeries:flour',
          Fluid.of('minecraft:water', 50),
        ])
        .id('createdelightcore:mixing/unfried_potato');
    }
  );
  run(
    [
      'createdelightcore:unfried_chicken_leg',
      'butchercraft:chicken_leg',
      'bakeries:flour',
      'minecraft:water',
    ],
    () => {
      e.recipes.create
        .mixing('createdelightcore:unfried_chicken_leg', [
          'butchercraft:chicken_leg',
          'bakeries:flour',
          Fluid.of('minecraft:water', 50),
        ])
        .id('createdelightcore:mixing/unfried_chicken_leg');
    }
  );
});
