// priority: 900

global.MOD_LIST = Platform.getList();

global.hasMod = function (modId) {
  return global.MOD_LIST.contains(modId);
};

global.hasAllMods = function (modIds) {
  return modIds.every((modId) => global.hasMod(modId));
};

global.hasAnyMod = function (modIds) {
  return modIds.some((modId) => global.hasMod(modId));
};

const BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
const FluidWrapper = Java.loadClass('dev.latvian.mods.kubejs.fluid.FluidWrapper');
const RegistryAccessContainer = Java.loadClass(
  'dev.latvian.mods.kubejs.util.RegistryAccessContainer'
);
const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');

global.registryIdExists = function (registry, id) {
  return registry.containsKey(ResourceLocation.parse(id));
};

global.itemExists = function (id) {
  return global.registryIdExists(BuiltInRegistries.ITEM, id);
};

global.itemIdFromStack = function (stack) {
  return String(stack).replace(/^\d+x\s+/, '');
};

global.itemStackExists = function (stack) {
  const item = global.itemIdFromStack(stack);
  return item.startsWith('#') || global.itemExists(item);
};

global.blockExists = function (id) {
  return global.registryIdExists(BuiltInRegistries.BLOCK, id);
};

global.fluidExists = function (id) {
  return global.registryIdExists(BuiltInRegistries.FLUID, id);
};

global.effectExists = function (id) {
  return global.registryIdExists(BuiltInRegistries.MOB_EFFECT, id);
};

global.getFluidIdsInIngredient = function (fluidIngredient) {
  const result = FluidWrapper.ingredientOfString(
    RegistryAccessContainer.current.nbt(),
    String(fluidIngredient)
  );

  if (result.error().isPresent()) {
    throw new Error(
      `Invalid fluid ingredient ${fluidIngredient}: ${result.error().get().message()}`
    );
  }

  const ids = [];
  result
    .result()
    .get()
    .getStacks()
    .forEach((stack) => {
      const id = String(BuiltInRegistries.FLUID.getKey(stack.getFluid()));

      if (id !== 'minecraft:empty' && !ids.includes(id)) {
        ids.push(id);
      }
    });

  return ids.sort();
};

// Expands a fluid tag into concrete fluid ids for code paths that must store
// one exact fluid id instead of a tag, such as item NBT or startup registration.
global.getFluidIdsInTag = function (tag) {
  const id = String(tag);
  return global.getFluidIdsInIngredient(id.startsWith('#') ? id : `#${id}`);
};

// 注册防撞：CDC 2.0.0.7 已存在同名条目时返回空壳 builder，避免 "Adding duplicate key" 崩档
global.cdRegistryAnyExists = function (id) {
  const s = String(id);
  const short = s.indexOf(':') >= 0 ? s.split(':').pop() : s;
  if (global.CDC_IDS && global.CDC_IDS.has(short)) return true;
  try {
    const key = ResourceLocation.parse(s);
    return (
      BuiltInRegistries.ITEM.containsKey(key) ||
      BuiltInRegistries.BLOCK.containsKey(key) ||
      BuiltInRegistries.FLUID.containsKey(key) ||
      BuiltInRegistries.MOB_EFFECT.containsKey(key) ||
      BuiltInRegistries.SOUND_EVENT.containsKey(key) ||
      BuiltInRegistries.ATTRIBUTE.containsKey(key) ||
      BuiltInRegistries.PARTICLE_TYPE.containsKey(key)
    );
  } catch (err) {
    return false;
  }
};

global.cdSafeCreate = function (event, id) {
  if (!global.cdRegistryAnyExists(id)) {
    return arguments.length > 2
      ? event.create.apply(event, Array.prototype.slice.call(arguments, 1))
      : event.create(id);
  }
  const stub = {};
  const noop = function () {
    return stub;
  };
  [
    'translationKey',
    'texture',
    'maxStackSize',
    'unstackable',
    'glow',
    'food',
    'maxDamage',
    'burnTime',
    'tooltip',
    'rarity',
    'group',
    'tag',
    'tagBlock',
    'color',
    'parentModel',
    'modelJson',
    'type',
    'form',
    'useDuration',
    'useAnimation',
    'container',
    'attachCapability',
    'thinTexture',
    'thickTexture',
    'noBlock',
    'noBucket',
    'bucketColor',
    'flowingTexture',
    'stillTexture',
    'displayName',
    'temperature',
    'viscosity',
    'fluidType',
    'soundType',
    'hardness',
    'resistance',
    'requiresTool',
    'item',
    'textureAll',
    'stoneSound',
    'defaultCutout',
    'copyParent',
    'noItem',
    'renderType',
    'property',
    'tab',
    'waterlogged',
    'randomTick',
    'instrument',
    'noteBlockSound',
    'modifyAttribute',
    'beneficial',
    'harmful',
    'effect',
    'category',
    'attribute',
    'value',
    'operation',
  ].forEach(function (name) {
    stub[name] = noop;
  });
  return stub;
};
