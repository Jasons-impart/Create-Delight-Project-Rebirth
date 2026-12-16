// priority: 900
// 由 CDR main 自动提取的增量（Create Jetpack）。每条配方都做存在性守卫，缺物品时静默跳过。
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
      'create_jetpack:jetpack',
      'create:brass_sheet',
      'create:shaft',
      'create_sa:steam_engine',
      'create:copper_backtank',
      'create_sa:large_fueling_tank',
      'create_sa:brass_jetpack_chestplate',
      'create_sa:large_filling_tank',
      'create:propeller',
      'minecraft:elytra',
    ],
    () => {
      e.recipes.create.mechanical_crafting(
        'create_jetpack:jetpack',
        [' ABA ', 'ACDCA', 'AEFGA', ' HIH '],
        {
          A: 'create:brass_sheet',
          B: 'create:shaft',
          C: 'create_sa:steam_engine',
          D: 'create:copper_backtank',
          E: 'create_sa:large_fueling_tank',
          F: 'create_sa:brass_jetpack_chestplate',
          G: 'create_sa:large_filling_tank',
          H: 'create:propeller',
          I: 'minecraft:elytra',
        }
      );
    }
  );
  run(
    [
      'create_jetpack:netherite_jetpack',
      'create:brass_sheet',
      'create:shaft',
      'create_sa:steam_engine',
      'create:netherite_backtank',
      'create_sa:large_fueling_tank',
      'create_sa:brass_jetpack_chestplate',
      'create_sa:large_filling_tank',
      'create:propeller',
      'minecraft:elytra',
    ],
    () => {
      e.recipes.create.mechanical_crafting(
        'create_jetpack:netherite_jetpack',
        [' ABA ', 'ACDCA', 'AEFGA', ' HIH '],
        {
          A: 'create:brass_sheet',
          B: 'create:shaft',
          C: 'create_sa:steam_engine',
          D: 'create:netherite_backtank',
          E: 'create_sa:large_fueling_tank',
          F: 'create_sa:brass_jetpack_chestplate',
          G: 'create_sa:large_filling_tank',
          H: 'create:propeller',
          I: 'minecraft:elytra',
        }
      );
    }
  );
});
