(() => {
  const BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
  const FurnaceFuelBurnTimeEvent = Java.loadClass(
    'net.neoforged.neoforge.event.furnace.FurnaceFuelBurnTimeEvent'
  );
  const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');

  const FUEL_MODIFIERS = [
    ['createdieselgenerators:ethanol_bucket', 3333, 'minecraft:bucket'],
    ['createdieselgenerators:plant_oil_bucket', 5000, 'minecraft:bucket'],
    ['createdieselgenerators:crude_oil_bucket', 10000, 'minecraft:bucket'],
    ['createdieselgenerators:biodiesel_bucket', 10000, 'minecraft:bucket'],
    ['createdieselgenerators:diesel_bucket', 40000, 'minecraft:bucket'],
    ['createdieselgenerators:gasoline_bucket', 40000, 'minecraft:bucket'],
    ['createmetallurgy:coke_block', 18000, null],
    ['mynethersdelight:magma_cake_slice', 5000, null],
    ['mynethersdelight:hot_cream_cone', 3000, null],
  ];

  // BiomassPellet / BiomassPelletBlock override Item#getBurnTime in Java (bypassing the
  // neoforge:furnace_fuels data map), and NeoForge's FurnaceFuel codec rejects burn_time <= 0.
  const ZERO_BURN_TIME_ITEMS = new Set([
    'createaddition:biomass_pellet',
    'createaddition:biomass_pellet_block',
  ]);

  ItemEvents.modification((event) => {
    FUEL_MODIFIERS.forEach(([id, burnTime, remainItemId]) => {
      if (!global.itemExists(id)) {
        return;
      }

      event.modify(id, (item) => {
        item.setBurnTime(burnTime);
        if (remainItemId != null && global.itemExists(remainItemId)) {
          item.setCraftingRemainder(BuiltInRegistries.ITEM.get(ResourceLocation.parse(remainItemId)));
        }
      });
    });
  });

  NativeEvents.onEvent(FurnaceFuelBurnTimeEvent, (event) => {
    const itemId = String(BuiltInRegistries.ITEM.getKey(event.getItemStack().getItem()));
    if (ZERO_BURN_TIME_ITEMS.has(itemId)) {
      event.setBurnTime(0);
    }
  });
})();
