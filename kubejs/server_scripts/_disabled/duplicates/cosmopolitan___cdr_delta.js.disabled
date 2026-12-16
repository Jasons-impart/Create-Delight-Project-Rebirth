// priority: 900
// 由 CDR main 自动提取的增量（Cosmopolitan）。每条配方都做存在性守卫，缺物品时静默跳过。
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
    ['cosmopolitan:jelly_roll', 'bakeries:cut_cake_base', 'cosmopolitan:berry_syrup_bottle'],
    () => {
      e.recipes.minecraft
        .crafting_shapeless('cosmopolitan:jelly_roll', [
          'bakeries:cut_cake_base',
          'cosmopolitan:berry_syrup_bottle',
        ])
        .id('createdelightcore:farmersdelight/jelly_roll');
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
  add('cosmopolitan:cooling_sources', [
    'ratatouille:frozen_block',
    'iceandfire:dragonscale_blue',
    'brewinandchewin:ice_crate',
    'createdelightcore:snowman_cooler',
  ]);
  add('cosmopolitan:carotene_sources', [
    'createdelightcore:enchanted_golden_carrot',
    'create_bic_bit:stamppot_bowl',
  ]);
  add('c:cookies', [
    'ends_delight:chorus_cookie',
    'farmersdelight:sweet_berry_cookie',
    'farmersdelight:honey_cookie',
    'farmersrespite:green_tea_cookie',
    'fruitsdelight:persimmon_cookie',
    'fruitsdelight:lemon_cookie',
    'fruitsdelight:cranberry_cookie',
    'fruitsdelight:bayberry_cookie',
    'vintagedelight:oatmeal_cookie',
    'collectorsreap:lime_cookie',
    'cavesdelight:star_cookie',
    'minersdelight:bat_cookie',
    'cosmopolitan:arbutus_berry_cookie',
    'cosmopolitan:birch_cookie',
    'cosmopolitan:howling_cookie',
    'cosmopolitan:molasses_cookie',
    'cosmopolitan:paw_cookie',
    'cosmopolitan:herbal_cookie',
  ]);
});
