// priority: 900
// 由 CDR main 自动提取的增量（Lightmans Currency）。每条配方都做存在性守卫，缺物品时静默跳过。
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
      'lightmanscurrency:trading_core',
      'createdelightcore:iron_coin',
      'createdelightcore:gold_coin',
    ],
    () => {
      e.recipes.kubejs
        .shaped('lightmanscurrency:trading_core', ['AAA', 'ABA', 'AAA'], {
          A: 'createdelightcore:iron_coin',
          B: 'createdelightcore:gold_coin',
        })
        .id('createdelightcore:trading_core');
    }
  );
  run(['lightmanscurrency:atm', 'lightmanscurrency:trading_core'], () => {
    e.recipes.kubejs
      .shaped('lightmanscurrency:atm', ['ABA', 'ACA', 'AAA'], {
        A: '#c:ingots/iron',
        B: '#c:glass_panes',
        C: 'lightmanscurrency:trading_core',
      })
      .id('createdelightcore:atm');
  });
  run(
    [
      'lightmanscurrency:wallet_ender_dragon',
      'lightmanscurrency:wallet_netherite',
      'minecraft:dragon_breath',
    ],
    () => {
      e.recipes.kubejs
        .shapeless('lightmanscurrency:wallet_ender_dragon', [
          'lightmanscurrency:wallet_netherite',
          'minecraft:dragon_breath',
        ])
        .id('createdelightcore:wallet/upgrade_wallet_netherite_to_wallet_ender_dragon');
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
  add('create:upright_on_belt', ['lctech:battery', 'lctech:battery_large']);
});
