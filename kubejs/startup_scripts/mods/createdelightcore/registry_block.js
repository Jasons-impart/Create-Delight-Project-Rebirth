// priority: 800
// 由 CDR 启动脚本移植：registry_block.js（缺失的方块才注册，已存在则跳过）
StartupEvents.registry('block', (e) => {
  const register = (id, fn) => {
    if (global.cdRegistryAnyExists(id) || global.blockExists(id)) return;
    try {
      fn();
    } catch (err) {
      console.warn('[启动注册跳过] ' + id + ': ' + err);
    }
  };
  register('createdelightcore:enriched_sky_stone_block', () => {
    e.create('createdelightcore:enriched_sky_stone_block')
      .translationKey('block.createdelight.enriched_sky_stone_block')
      .soundType('stone')
      .hardness(10)
      .resistance(10)
      .tagBlock(`minecraft:mineable/pickaxe`)
      .tagBlock(`minecraft:needs_iron_tool`)
      .requiresTool(true);
  });
  register('createdelightcore:iron_casing', () => {
    e.create('createdelightcore:iron_casing')
      .translationKey('block.createdelight.iron_casing')
      .soundType('metal')
      .hardness(10)
      .resistance(10)
      .tagBlock(`minecraft:mineable/pickaxe`)
      .tagBlock(`minecraft:needs_iron_tool`)
      .requiresTool(true);
  });
  register('createdelightcore:space_casing', () => {
    e.create('createdelightcore:space_casing')
      .translationKey('block.createdelight.space_casing')
      .soundType('metal')
      .hardness(100)
      .resistance(100)
      .tagBlock(`minecraft:mineable/pickaxe`)
      .tagBlock(`minecraft:needs_iron_tool`)
      .tagBlock('minecraft:wither_immune')
      .tagBlock('minecraft:dragon_immune')
      .requiresTool(true);
  });
  register('createdelightcore:sky_steel_casing', () => {
    e.create('createdelightcore:sky_steel_casing')
      .translationKey('block.createdelight.sky_steel_casing')
      .soundType('metal')
      .hardness(30)
      .resistance(10)
      .tagBlock(`minecraft:mineable/pickaxe`)
      .tagBlock(`minecraft:needs_iron_tool`)
      .tagBlock('minecraft:wither_immune')
      .tagBlock('minecraft:dragon_immune')
      .requiresTool(true);
  });
});
