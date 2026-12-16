// priority: 900
// 由 CDR main 自动提取的增量（Immersive Aircraft）。每条配方都做存在性守卫，缺物品时静默跳过。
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
      'immersive_aircraft:quadrocopter',
      'immersive_aircraft:propeller',
      'minecraft:bamboo_planks',
      'minecraft:scaffolding',
      'immersive_aircraft:engine',
    ],
    () => {
      e.recipes.create.mechanical_crafting(
        'immersive_aircraft:quadrocopter',
        ['ABA', 'BCB', 'ADA'],
        {
          A: 'immersive_aircraft:propeller',
          B: 'minecraft:bamboo_planks',
          C: 'minecraft:scaffolding',
          D: 'immersive_aircraft:engine',
        }
      );
    }
  );
  run(
    [
      'immersive_aircraft:biplane',
      'immersive_aircraft:propeller',
      'immersive_aircraft:engine',
      'immersive_aircraft:hull',
    ],
    () => {
      e.recipes.create.mechanical_crafting(
        'immersive_aircraft:biplane',
        ['  A  ', '  B  ', 'CCDCC', '  E  ', ' CEC '],
        {
          A: 'immersive_aircraft:propeller',
          B: 'immersive_aircraft:engine',
          C: 'immersive_aircraft:hull',
          D: '#minecraft:wooden_trapdoors',
          E: '#minecraft:logs',
        }
      );
    }
  );
  run(
    [
      'immersive_aircraft:boiler',
      'minecraft:copper_ingot',
      'create_sa:small_filling_tank',
      'create_sa:heat_engine',
      'create_sa:small_fueling_tank',
    ],
    () => {
      e.recipes.create.mechanical_crafting(
        'immersive_aircraft:boiler',
        ['AAA', 'ABA', 'ACA', 'ADA', 'AAA'],
        {
          A: 'minecraft:copper_ingot',
          B: 'create_sa:small_filling_tank',
          C: 'create_sa:heat_engine',
          D: 'create_sa:small_fueling_tank',
        }
      );
    }
  );
  run(
    [
      'man_of_many_planes:scarlet_biplane',
      'immersive_aircraft:improved_landing_gear',
      'immersive_aircraft:enhanced_propeller',
      'immersive_aircraft:hull_reinforcement',
      'immersive_aircraft:biplane',
      'create:railway_casing',
    ],
    () => {
      e.recipes.create.mechanical_crafting(
        'man_of_many_planes:scarlet_biplane',
        [' ABA ', 'CCDCC', ' CEC ', '  E  ', ' CAC '],
        {
          A: 'immersive_aircraft:improved_landing_gear',
          B: 'immersive_aircraft:enhanced_propeller',
          C: 'immersive_aircraft:hull_reinforcement',
          D: 'immersive_aircraft:biplane',
          E: 'create:railway_casing',
        }
      );
    }
  );
  run(
    [
      'man_of_many_planes:economy_plane',
      'immersive_aircraft:improved_landing_gear',
      'immersive_aircraft:hull_reinforcement',
      'immersive_aircraft:sail',
      'immersive_aircraft:enhanced_propeller',
      'immersive_aircraft:biplane',
    ],
    () => {
      e.recipes.create
        .mechanical_crafting('man_of_many_planes:economy_plane', ['ABC', 'DEB', 'ABC'], {
          A: 'immersive_aircraft:improved_landing_gear',
          B: 'immersive_aircraft:hull_reinforcement',
          C: 'immersive_aircraft:sail',
          D: 'immersive_aircraft:enhanced_propeller',
          E: 'immersive_aircraft:biplane',
        })
        .id('man_of_many_planes:economy_plane');
    }
  );
});
