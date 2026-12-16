// 1.21.1 / KubeJS 2101：需要读取物品标签与数据组件的 tooltip 必须用 dynamicTooltips，
// modifyTooltips 的 TooltipActionBuilder 不提供 item。
ItemEvents.dynamicTooltips('createdelightcore:crop_tooltip', (e) => {
  const item = e.item;
  if (item == null) return;

  let hasQualityFood = false;
  try {
    hasQualityFood = item.hasNBT() && item.nbt.contains('quality_food');
  } catch (err) {
    hasQualityFood = false;
  }
  if (!hasQualityFood) return;

  let tags = null;
  try {
    tags = item.getTags();
  } catch (err) {
    tags = null;
  }
  if (tags == null) return;

  try {
    if (tags.anyMatch((tag) => tag.location().toString().startsWith('eclipticseasons'))) {
      e.add(Text.translate('tooltip.createdelight.quality_crop_grow'));
    }
  } catch (err) {
    console.warn('[crop_tooltip] 季节标签判断失败: ' + err);
  }
  try {
    if (item.edible) e.add(Text.translate('tooltip.createdelight.quality_food_eaten'));
  } catch (err) {
    console.warn('[crop_tooltip] edible 判断失败: ' + err);
  }
  e.add(Text.translate('tooltip.createdelight.quality_sell'));
});
