(() => {
  if (!global.hasMod('cosmopolitan')) return;

  // 1.5.6 registers birch_cookie as a plain EffectItem with vanilla cookie food
  // and no built-in Mining Fatigue tooltip key; keep the legacy CDR tooltip text.
  ItemEvents.modifyTooltips((event) => {
    event.add(Ingredient.of('cosmopolitan:birch_cookie'), [
      Text.translatable('item.cosmopolitan.birch_cookie.tooltip'),
    ]);
  });

  ClientEvents.lang('zh_cn', (event) => {
    event.add('item.cosmopolitan.birch_cookie.tooltip', '§9清除挖掘疲劳');
  });
  ClientEvents.lang('en_us', (event) => {
    event.add('item.cosmopolitan.birch_cookie.tooltip', '§9Clear Mining Fatigue');
  });
})();
