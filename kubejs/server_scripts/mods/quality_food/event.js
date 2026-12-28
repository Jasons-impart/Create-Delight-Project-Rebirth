if (global.hasAllMods(['quality_food', 'createdelightcore'])) {
  (() => {
    const $QualityFoodCompat = Java.loadClass(
      'io.github.jasonsimpart.compat.qualityfood.QualityFoodCompat'
    );
    const pendingClearUuids = new Set();

    EntityEvents.drops((event) => {
      event.drops.forEach((drop) => {
        if (!drop || !drop.item || drop.item.isEmpty()) {
          return;
        }

        const item = drop.item;
        if (item.id.startsWith('butchercraft:') && item.id.endsWith('_carcass')) {
          return;
        }

        const uuid = String(drop.getUuid());
        pendingClearUuids.add(uuid);
        event.server.scheduleInTicks(1, () => {
          pendingClearUuids.delete(uuid);
        });
      });
    });

    EntityEvents.spawned('minecraft:item', (event) => {
      const entity = event.entity;
      if (!entity || entity.type !== 'minecraft:item') {
        return;
      }

      if (!pendingClearUuids.delete(String(entity.getUuid()))) {
        return;
      }

      const stack = entity.item;
      if (!stack || stack.isEmpty()) {
        return;
      }

      $QualityFoodCompat.clearQuality(stack);
      entity.setItem(stack.copy());
    });
  })();
}
