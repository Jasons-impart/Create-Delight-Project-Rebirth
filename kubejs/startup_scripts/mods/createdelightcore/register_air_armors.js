/** @format */

// 无任何加成的空气套装 唯一的亮点就是无法破坏（在配方里加无法破坏tag）
// 1.21: ItemEvents.armorTierRegistry 已移除；该套装防御/韧性均为 0，材质定义省略

StartupEvents.registry('item', (event) => {
  ['helmet', 'chestplate', 'leggings', 'boots'].forEach((a) => {
    global
      .cdSafeCreate(event, `createdelightcore:air_${a}`, a)
      .rarity('uncommon')
      .maxDamage(1)
      .translationKey(`item.createdelight.air_${a}`);
  });
});
