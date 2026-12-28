if (global.hasAllMods(['youkaishomecoming', 'crabbersdelight', 'lootjs'])) {
  LootJS.modifiers((event) => {
    event
      .addEntityModifier('youkaishomecoming:tuna')
      .replaceLoot('minecraft:bone_meal', 'crabbersdelight:fish_bones');

    if (global.hasMod('alexsmobsup')) {
      event.addEntityModifier('alexsmobsup:catfish').addLoot('crabbersdelight:fish_bones');
    }
  });
}
