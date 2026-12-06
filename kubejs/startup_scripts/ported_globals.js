// priority: 1100
// 移植脚本用到的全局容器与探测函数。
// KubeJS 7 不允许在 server_scripts 里对 global 顶层赋值，因此容器与工具函数都在这里预置。

global.OrderDeliverySettlement = global.OrderDeliverySettlement || {};

// 判断某个物品 ID 是否真的注册在注册表里（用于跳过 CDPR 尚未实现的 CDC 内容）
global.cdrHasItem = (id) => {
  try {
    const Registries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
    const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');
    return Registries.ITEM.containsKey(ResourceLocation.parse(id));
  } catch (e) {
    return false;
  }
};

// 判断某个流体 ID 是否存在
global.cdrHasFluid = (id) => {
  try {
    const Registries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
    const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');
    return Registries.FLUID.containsKey(ResourceLocation.parse(id));
  } catch (e) {
    return false;
  }
};

// 判断某个方块 ID 是否存在
global.cdrHasBlock = (id) => {
  try {
    const Registries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
    const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');
    return Registries.BLOCK.containsKey(ResourceLocation.parse(id));
  } catch (e) {
    return false;
  }
};
