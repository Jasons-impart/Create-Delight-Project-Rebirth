// priority: 900
// 由 CDR main 自动提取的增量（Bakeries）。每条配方都做存在性守卫，缺物品时静默跳过。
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
  run(['minecraft:bread', 'bakeries:whole_wheat_dough'], () => {
    e.recipes.minecraft.smoking(Item.of('minecraft:bread'), 'bakeries:whole_wheat_dough', 0.7, 100);
  });
  run(['minecraft:bread', 'minecraft:wheat'], () => {
    e.recipes.kubejs
      .shaped('minecraft:bread', ['AAA'], {
        A: 'minecraft:wheat',
      })
      .id('minecraft:shapeless/bread');
  });
  run(['bakeries:scone_dough', 'createdelightcore:puff_pastry'], () => {
    e.recipes.bakeries
      .dough_crafting_table('bakeries:scone_dough', 'createdelightcore:puff_pastry', 8)
      .id('createdelightcore:dough_crafting_table/scone_dough');
  });
  run(['bakeries:pizza_flatbread', 'ratatouille:salty_dough'], () => {
    e.recipes.bakeries
      .dough_crafting_table('bakeries:pizza_flatbread', 'ratatouille:salty_dough', 1)
      .id('createdelightcore:dough_crafting_table/pizza_flatbread');
  });
  run(
    [
      'bakeries:red_velvet_cake_base',
      'ratatouille:cake_mold',
      'createdelightcore:red_velvet_cake_mold_baked',
    ],
    () => {
      e.recipes.ratatouille
        .demolding(
          ['bakeries:red_velvet_cake_base', 'ratatouille:cake_mold'],
          'createdelightcore:red_velvet_cake_mold_baked'
        )
        .id('createdelightcore:demolding/red_velvet_cake_mold_baked');
    }
  );
  run(['bakeries:bagel_dough', 'bakeries:sweet_dough'], () => {
    e.recipes.bakeries
      .dough_crafting_table('bakeries:bagel_dough', 'bakeries:sweet_dough', 2)
      .id('bakeries:dough_crafting_table/bagel_dough');
  });
  run(['bakeries:baguette_dough', 'ratatouille:salty_dough'], () => {
    e.recipes.bakeries
      .dough_crafting_table('bakeries:baguette_dough', 'ratatouille:salty_dough', 1)
      .id('bakeries:dough_crafting_table/baguette_dough');
  });
  run(['bakeries:ciabatta_dough', 'ratatouille:salty_dough'], () => {
    e.recipes.bakeries
      .dough_crafting_table('bakeries:ciabatta_dough', 'ratatouille:salty_dough', 2)
      .id('bakeries:dough_crafting_table/ciabatta_dough');
  });
  run(['bakeries:country_bread_dough', 'ratatouille:salty_dough'], () => {
    e.recipes.bakeries
      .dough_crafting_table('bakeries:country_bread_dough', 'ratatouille:salty_dough', 1)
      .id('bakeries:dough_crafting_table/country_bread_dough');
  });
  run(['bakeries:croissant_dough', 'createdelightcore:puff_pastry'], () => {
    e.recipes.bakeries
      .dough_crafting_table('bakeries:croissant_dough', 'createdelightcore:puff_pastry', 1)
      .id('bakeries:dough_crafting_table/croissant_dough');
  });
  run(['bakeries:round_bread_dough', 'bakeries:sweet_dough'], () => {
    e.recipes.bakeries
      .dough_crafting_table('bakeries:round_bread_dough', 'bakeries:sweet_dough', 4)
      .id('bakeries:dough_crafting_table/round_bread_dough');
  });
  run(['bakeries:whole_wheat_bagel_dough', 'bakeries:whole_wheat_dough'], () => {
    e.recipes.bakeries
      .dough_crafting_table('bakeries:whole_wheat_bagel_dough', 'bakeries:whole_wheat_dough', 2)
      .id('bakeries:dough_crafting_table/whole_wheat_bagel_dough');
  });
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
  add('someassemblyrequired:sandwich_bread', [
    'bakeries:sliced_toast',
    'bakeries:sliced_cheese_cocoa_toast',
    'bakeries:country_bread_slice',
  ]);
  add('c:cheese/mild/cream', ['bakeries:cheese_cream']);
});
