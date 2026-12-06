ItemEvents.modification((e) => {
  /**
   *
   * @param {Special.Item} id
   * @param {number} burnTime
   * @param {Internal.Item_} remainItem
   */
  function modify(id, burnTime, remainItem) {
    // 1.21 的 c:furnace_fuels data map 要求燃烧值必须为正数；
    // 写入 0 会让世界加载时 DataResult 编码失败直接崩档，因此 0 值只设剩余物、跳过燃料值。
    if (burnTime == null || burnTime <= 0) {
      if (remainItem != null) {
        e.modify(id, (item) => {
          item.setCraftingRemainder(remainItem);
        });
      }
      return;
    }
    e.modify(id, (item) => {
      item.setBurnTime(burnTime);
      if (remainItem != null) {
        item.setCraftingRemainder(remainItem);
      }
    });
  }

  modify('createdieselgenerators:ethanol_bucket', 3333, 'minecraft:bucket');
  modify('createdieselgenerators:plant_oil_bucket', 5000, 'minecraft:bucket');
  modify('createdieselgenerators:crude_oil_bucket', 10000, 'minecraft:bucket');
  modify('createdieselgenerators:biodiesel_bucket', 10000, 'minecraft:bucket');
  modify('createdieselgenerators:diesel_bucket', 40000, 'minecraft:bucket');
  modify('createdieselgenerators:gasoline_bucket', 40000, 'minecraft:bucket');
  modify('createdelightcore:ethylene_fluid_bucket', 25000, 'minecraft:bucket');
  modify('createdelightcore:fuel_mixtures_bucket', 50000, 'minecraft:bucket');
  modify('createdelightcore:lubricating_oil_bucket', 10000, 'minecraft:bucket');
  // 液体燃料桶必须声明 empty bucket 剩余物：BlazeBurnerBlockMixin 对「有流体
  // capability 且无剩余物」的物品跳过 shrink，缺剩余物会留下 cap 已空的残桶。
  modify('createdelightcore:cryo_fuel_bucket', 0, 'minecraft:bucket');
  modify('createmetallurgy:coke_block', 18000);
  modify('createaddition:biomass_pellet', 0);
  modify('createaddition:biomass_pellet_block', 0);
  modify('mynethersdelight:magma_cake_slice', 5000);
  modify('mynethersdelight:hot_cream_cone', 3000);
});
