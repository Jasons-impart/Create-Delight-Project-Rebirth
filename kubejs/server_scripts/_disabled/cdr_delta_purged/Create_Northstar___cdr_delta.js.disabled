// priority: 900
// 由 CDR main 自动提取的增量（Create Northstar）。每条配方都做存在性守卫，缺物品时静默跳过。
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
      'createdelightcore:fuel_mixtures',
      'createdieselgenerators:gasoline',
      'createdieselgenerators:diesel',
    ],
    () => {
      e.recipes.create
        .mixing(Fluid.of('createdelightcore:fuel_mixtures', 100), [
          Fluid.of('createdieselgenerators:gasoline', 50),
          Fluid.of('createdieselgenerators:diesel', 50),
        ])
        .id('createdelightcore:recipes/fuel_mixtures');
    }
  );
  run(
    [
      'createdelightcore:fuel_mixtures',
      'createdieselgenerators:gasoline',
      'createdieselgenerators:biodiesel',
    ],
    () => {
      e.recipes.create
        .mixing(Fluid.of('createdelightcore:fuel_mixtures', 200), [
          Fluid.of('createdieselgenerators:gasoline', 50),
          Fluid.of('createdieselgenerators:biodiesel', 75),
        ])
        .id('createdelightcore:sub_recipes/fuel_mixtures');
    }
  );
  run(
    [
      'createdelightcore:ice_lubricating_oil',
      'createdelightcore:lubricating_oil',
      'createdelightcore:ice_dragon_blood',
    ],
    () => {
      e.recipes.create.mixing(Fluid.of('createdelightcore:ice_lubricating_oil', 500), [
        Fluid.of('createdelightcore:lubricating_oil', 250),
        Fluid.of('createdelightcore:ice_dragon_blood', 25),
      ]);
    }
  );
});

ServerEvents.tags('block', (e) => {
  const add = (tag, ids) => {
    const ok = ids.filter((id) => !id.includes(':') || global.cdrHasBlock(id));
    if (!ok.length) return;
    try {
      e.add(tag, ok);
    } catch (err) {
      console.warn('[CDR标签跳过] ' + err);
    }
  };
  add('northstar:tier_1_heat_resistance', [
    'northstar:tungsten_block',
    'northstar:tungsten_sheetmetal',
    'northstar:tungsten_plating',
    'northstar:tungsten_pillar',
  ]);
  add('northstar:tier_2_heat_resistance', [
    'northstar:titanium_sheetmetal',
    'northstar:titanium_plating',
    'northstar:titanium_pillar',
  ]);
  add('northstar:tier_3_heat_resistance', [
    'northstar:martian_steel_sheetmetal',
    'northstar:martian_steel_plating',
    'northstar:martian_steel_pillar',
    'northstar:martian_steel_blue_lamp',
    'northstar:martian_steel_lamp',
    'northstar:martian_steel_large_plating',
  ]);
  add('northstar:heat_resistant', [
    'minecraft:netherite_helmet',
    'minecraft:netherite_chestplate',
    'minecraft:netherite_boots',
    'create_jetpack:netherite_jetpack',
    'create_sa:netherite_jetpack_chestplate',
    'iceandfire:dragonsteel_ice_helmet',
    'iceandfire:dragonsteel_ice_chestplate',
    'iceandfire:dragonsteel_ice_leggings',
    'iceandfire:dragonsteel_ice_boots',
  ]);
  add('northstar:insulating', [
    'iceandfire:dragonsteel_fire_helmet',
    'iceandfire:dragonsteel_fire_chestplate',
    'iceandfire:dragonsteel_fire_leggings',
    'iceandfire:dragonsteel_fire_boots',
  ]);
  add('createdelightcore:can_survive_northstar', [
    'iceandfire:mob_skull',
    'iceandfire:cyclops',
    'minecraft:sheep',
    'minecraft:chicken',
    'iceandfire:gorgon',
    'iceandfire:deathworm',
    'iceandfire:cockatrice',
    'iceandfire:myrmex_egg',
    'iceandfire:myrmex_queen',
    'iceandfire:myrmex_royal',
    'iceandfire:myrmex_sentinel',
    'iceandfire:myrmex_soldier',
    'iceandfire:myrmex_swarmer',
    'iceandfire:myrmex_worker',
    'iceandfire:dragon_egg',
    'iceandfire:dragon_skull',
    'iceandfire:fire_dragon',
    'iceandfire:ice_dragon',
    'iceandfire:lightning_dragon',
    'iceandfire:stymphalian_bird',
    'iceandfire:amphithere',
    'iceandfire:hydra',
    'iceandfire:lightning_dragon',
    'alexsmobsup:cosmic_cod',
    'alexscavesup:teletor',
    'alexscavesup:magnetron',
    'alexscavesup:boundroid',
    'alexscavesup:boundroid_winch',
    'alexscavesup:ferrouslime',
    'alexscavesup:notor',
    'alexscavesup:nucleeper',
    'alexscavesup:radgill',
    'alexscavesup:brainiac',
    'alexscavesup:raycat',
    'alexscavesup:gammaroach',
    'alexscavesup:tremorzilla',
  ]);
});
