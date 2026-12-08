// priority: 900
// 由 CDR main 自动提取的增量（Ice and Fire）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['createdelightcore:fire_dragon_blood', 'iceandfire:fire_dragon_flesh'], () => {
    e.recipes.create
      .mixing(Fluid.of('createdelightcore:fire_dragon_blood', 30), 'iceandfire:fire_dragon_flesh')
      .id('createdelightcore:mixing/fire_dragon_blood_1');
  });
  run(['createdelightcore:fire_dragon_blood', 'iceandfire:fire_dragon_heart'], () => {
    e.recipes.create
      .mixing(Fluid.of('createdelightcore:fire_dragon_blood', 90), 'iceandfire:fire_dragon_heart')
      .id('createdelightcore:mixing/fire_dragon_blood_2');
  });
  run(
    [
      'iceandfire:dragonbone_sword_fire',
      'iceandfire:dragonbone_sword',
      'createdelightcore:fire_dragon_blood',
    ],
    () => {
      e.recipes.create
        .filling('iceandfire:dragonbone_sword_fire', [
          'iceandfire:dragonbone_sword',
          Fluid.of('createdelightcore:fire_dragon_blood', 250),
        ])
        .id('createdelightcore:dragonbone_sword_fire');
    }
  );
  run(
    [
      'iceandfire:fire_dragon_blood',
      'minecraft:glass_bottle',
      'createdelightcore:fire_dragon_blood',
    ],
    () => {
      e.recipes.create
        .filling('iceandfire:fire_dragon_blood', [
          'minecraft:glass_bottle',
          Fluid.of('createdelightcore:fire_dragon_blood', 250),
        ])
        .id('createdelightcore:fire_dragon_blood');
    }
  );
  run(
    [
      'createdelightcore:fire_dragon_blood',
      'minecraft:glass_bottle',
      'iceandfire:fire_dragon_blood',
    ],
    () => {
      e.recipes.create
        .emptying(
          [Fluid.of('createdelightcore:fire_dragon_blood', 250), 'minecraft:glass_bottle'],
          'iceandfire:fire_dragon_blood'
        )
        .id('createdelightcore:empting/fire_dragon_blood');
    }
  );
  run(['createdelightcore:ice_dragon_blood', 'iceandfire:ice_dragon_flesh'], () => {
    e.recipes.create
      .mixing(Fluid.of('createdelightcore:ice_dragon_blood', 30), 'iceandfire:ice_dragon_flesh')
      .id('createdelightcore:mixing/ice_dragon_blood_1');
  });
  run(['createdelightcore:ice_dragon_blood', 'iceandfire:ice_dragon_heart'], () => {
    e.recipes.create
      .mixing(Fluid.of('createdelightcore:ice_dragon_blood', 90), 'iceandfire:ice_dragon_heart')
      .id('createdelightcore:mixing/ice_dragon_blood_2');
  });
  run(
    [
      'iceandfire:dragonbone_sword_ice',
      'iceandfire:dragonbone_sword',
      'createdelightcore:ice_dragon_blood',
    ],
    () => {
      e.recipes.create
        .filling('iceandfire:dragonbone_sword_ice', [
          'iceandfire:dragonbone_sword',
          Fluid.of('createdelightcore:ice_dragon_blood', 250),
        ])
        .id('createdelightcore:dragonbone_sword_ice');
    }
  );
  run(
    ['iceandfire:ice_dragon_blood', 'minecraft:glass_bottle', 'createdelightcore:ice_dragon_blood'],
    () => {
      e.recipes.create
        .filling('iceandfire:ice_dragon_blood', [
          'minecraft:glass_bottle',
          Fluid.of('createdelightcore:ice_dragon_blood', 250),
        ])
        .id('createdelightcore:ice_dragon_blood');
    }
  );
  run(
    ['createdelightcore:ice_dragon_blood', 'minecraft:glass_bottle', 'iceandfire:ice_dragon_blood'],
    () => {
      e.recipes.create
        .emptying(
          [Fluid.of('createdelightcore:ice_dragon_blood', 250), 'minecraft:glass_bottle'],
          'iceandfire:ice_dragon_blood'
        )
        .id('createdelightcore:empting/ice_dragon_blood');
    }
  );
  run(['createdelightcore:lightning_dragon_blood', 'iceandfire:lightning_dragon_flesh'], () => {
    e.recipes.create
      .mixing(
        Fluid.of('createdelightcore:lightning_dragon_blood', 30),
        'iceandfire:lightning_dragon_flesh'
      )
      .id('createdelightcore:mixing/lightning_dragon_blood_1');
  });
  run(['createdelightcore:lightning_dragon_blood', 'iceandfire:lightning_dragon_heart'], () => {
    e.recipes.create
      .mixing(
        Fluid.of('createdelightcore:lightning_dragon_blood', 90),
        'iceandfire:lightning_dragon_heart'
      )
      .id('createdelightcore:mixing/lightning_dragon_blood_2');
  });
  run(
    [
      'createdelightcore:lightning_dragon_blood',
      'minecraft:glass_bottle',
      'iceandfire:lightning_dragon_blood',
    ],
    () => {
      e.recipes.create
        .emptying(
          [Fluid.of('createdelightcore:lightning_dragon_blood', 250), 'minecraft:glass_bottle'],
          'iceandfire:lightning_dragon_blood'
        )
        .id('createdelightcore:empting/lightning_dragon_blood');
    }
  );
  run(
    [
      'iceandfire:dragonbone_sword_lightning',
      'iceandfire:dragonbone_sword',
      'createdelightcore:lightning_dragon_blood',
    ],
    () => {
      e.recipes.create
        .filling('iceandfire:dragonbone_sword_lightning', [
          'iceandfire:dragonbone_sword',
          Fluid.of('createdelightcore:lightning_dragon_blood', 250),
        ])
        .id('createdelightcore:dragonbone_sword_lightning');
    }
  );
  run(
    [
      'iceandfire:lightning_dragon_blood',
      'minecraft:glass_bottle',
      'createdelightcore:lightning_dragon_blood',
    ],
    () => {
      e.recipes.create
        .filling('iceandfire:lightning_dragon_blood', [
          'minecraft:glass_bottle',
          Fluid.of('createdelightcore:lightning_dragon_blood', 250),
        ])
        .id('createdelightcore:lightning_dragon_blood');
    }
  );
  run(
    [
      'createdelightcore:fire_dragon_blood',
      'iceandfire:fire_lily',
      'createdelightcore:nuclear_waste',
    ],
    () => {
      e.recipes.create.mixing(Fluid.of('createdelightcore:fire_dragon_blood', 500), [
        'iceandfire:fire_lily',
        Fluid.of('createdelightcore:nuclear_waste', 100),
        Fluid.of('createdelightcore:fire_dragon_blood', 250),
      ]);
    }
  );
  run(
    [
      'createdelightcore:lightning_dragon_blood',
      'iceandfire:lightning_lily',
      'createdelightcore:nuclear_waste',
    ],
    () => {
      e.recipes.create.mixing(Fluid.of('createdelightcore:lightning_dragon_blood', 500), [
        'iceandfire:lightning_lily',
        Fluid.of('createdelightcore:nuclear_waste', 100),
        Fluid.of('createdelightcore:lightning_dragon_blood', 250),
      ]);
    }
  );
});

ServerEvents.tags('item', (e) => {
  const add = (tag, ids) => {
    const ok = ids.filter((id) => !id.includes(':') || global.cdrHasItem(id));
    if (!ok.length) return;
    try {
      e.add(tag, ok);
    } catch (err) {
      console.warn('[CDR标签跳过] ' + err);
    }
  };
  add('curios:head', ['iceandfire:earplugs', 'iceandfire:blindfold']);
  add('createdelightcore:dragon_flesh', [
    'iceandfire:fire_dragon_flesh',
    'iceandfire:ice_dragon_flesh',
    'iceandfire:lightning_dragon_flesh',
  ]);
  add('minecraft:logs', ['iceandfire:dreadwood_log']);
  add('createdelightcore:molten_dragon_steel', [
    'createdelightcore:molten_fire_steel',
    'createdelightcore:molten_ice_steel',
    'createdelightcore:molten_lightning_steel',
  ]);
});
