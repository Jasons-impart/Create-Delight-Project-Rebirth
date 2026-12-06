// priority: 1200
// 由 CDR client_scripts/00_java_classes.js 移植。
// 1.21.1 下部分类路径已变化，逐个容错加载：缺失的记 null，调用处自行判断。
const CD_CLASSES = {
  ACParticleRegistry: 'com.github.alexmodguy.alexscaves.client.particle.ACParticleRegistry',
  BlockParticleOption: 'net.minecraft.core.particles.BlockParticleOption',
  BlockStateProperties: 'net.minecraft.world.level.block.state.properties.BlockStateProperties',
  CDConfig: 'io.github.jasonsimpart.createdelightcore.CDConfig',
  CreateSceneBuilder: 'com.simibubi.create.foundation.ponder.CreateSceneBuilder',
  FeatureToggle: 'com.hlysine.create_connected.config.FeatureToggle',
  FluidFX: 'com.simibubi.create.content.fluids.FluidFX',
  HoloGui: 'se.mickelus.tetra.items.modular.impl.holo.gui.HoloGui',
  ItemEffect: 'se.mickelus.tetra.effect.ItemEffect',
  ItemParticleOption: 'net.minecraft.core.particles.ItemParticleOption',
  JEIInternal: 'mezz.jei.common.Internal',
  JEIRecipeTypes: 'mezz.jei.api.constants.RecipeTypes',
  Lighting: 'com.mojang.blaze3d.platform.Lighting',
  ModularItem: 'se.mickelus.tetra.items.modular.ModularItem',
  ParticleTypes: 'net.minecraft.core.particles.ParticleTypes',
  QualityConfig: 'de.cadentem.quality_food.config.QualityConfig',
  QualityUtils: 'de.cadentem.quality_food.util.QualityUtils',
  Rarity: 'net.minecraft.world.item.Rarity',
  ResourceLocation: 'net.minecraft.resources.ResourceLocation',
  SequencedAssemblyItem: 'com.simibubi.create.content.processing.sequenced.SequencedAssemblyItem',
  BetterCombat_KeyBindings: 'net.bettercombat.client.BetterCombatKeybindings',
  improvedMobs_CapabilityProvider:
    'io.github.flemmli97.improvedmobs.forge.capability.CapabilityProvider',
};

global.CDClientJavaClasses = {};

Object.entries(CD_CLASSES).forEach(([key, cls]) => {
  try {
    global.CDClientJavaClasses['$' + key] = Java.loadClass(cls);
  } catch (err) {
    global.CDClientJavaClasses['$' + key] = null;
  }
});
// 兼容 CDR 里 BetterCombat$KeyBindings / improvedMobs$CapabilityProvider 的写法
global.CDClientJavaClasses['BetterCombat$KeyBindings'] =
  global.CDClientJavaClasses['$BetterCombat_KeyBindings'];
global.CDClientJavaClasses['improvedMobs$CapabilityProvider'] =
  global.CDClientJavaClasses['$improvedMobs_CapabilityProvider'];
