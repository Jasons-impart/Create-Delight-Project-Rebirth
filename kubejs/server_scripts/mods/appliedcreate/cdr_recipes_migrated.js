// priority: 900
// 由 CDR main 自动提取的增量（Applied Create）。每条配方都做存在性守卫，缺物品时静默跳过。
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
      'appliedcreate:andesite_pattern_provider',
      'createdeco:andesite_sheet',
      'northstar:polished_lunar_sapphire',
      'create:andesite_casing',
      'ae2:pattern_provider',
      'createdelightcore:mechanical_craft_encoder',
    ],
    () => {
      e.recipes.create
        .mechanical_crafting(
          'appliedcreate:andesite_pattern_provider',
          ['AABAA', 'ABCBA', 'BCDCB', 'ABEBA', 'AABAA'],
          {
            A: 'createdeco:andesite_sheet',
            B: 'northstar:polished_lunar_sapphire',
            C: 'create:andesite_casing',
            D: 'ae2:pattern_provider',
            E: 'createdelightcore:mechanical_craft_encoder',
          }
        )
        .id('createdelightcore:mechanical_crafting/andesite_pattern_provider');
    }
  );
  run(
    [
      'appliedcreate:brass_pattern_provider',
      'create:brass_sheet',
      'northstar:martian_steel_sheet',
      'create:brass_casing',
      'extendedae:ex_pattern_provider',
      'createdelightcore:mechanical_craft_encoder',
    ],
    () => {
      e.recipes.create
        .mechanical_crafting(
          'appliedcreate:brass_pattern_provider',
          ['AABAA', 'ABCBA', 'BCDCB', 'ABEBA', 'AABAA'],
          {
            A: 'create:brass_sheet',
            B: 'northstar:martian_steel_sheet',
            C: 'create:brass_casing',
            D: 'extendedae:ex_pattern_provider',
            E: 'createdelightcore:mechanical_craft_encoder',
          }
        )
        .id('createdelightcore:mechanical_crafting/brass_pattern_provider');
    }
  );
});
