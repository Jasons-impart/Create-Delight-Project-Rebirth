(() => {
  if (!global.hasMod('cosmopolitan') || !global.hasMod('renderjs')) return;

  let DataComponents = Java.loadClass('net.minecraft.core.component.DataComponents');
  let BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
  let ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');
  let Lighting = Java.loadClass('com.mojang.blaze3d.platform.Lighting');

  function getHerbalCookieEffectId(stack) {
    if (!stack) return '';

    try {
      let customData = stack.get(DataComponents.CUSTOM_DATA);
      if (!customData) return '';

      let tag = customData.copyTag();
      let effects = tag.getList('Effects', 10);
      if (!effects || effects.isEmpty()) return '';

      let effect = effects.getCompound(0);
      let effectId = effect.getString('forge:effect_id');
      if (effectId && effectId.length > 0) {
        return effectId;
      }

      let numericId = effect.getInt('EffectId');
      let mobEffect = BuiltInRegistries.MOB_EFFECT.byId(numericId);
      if (mobEffect) {
        let key = BuiltInRegistries.MOB_EFFECT.getKey(mobEffect);
        if (key) return String(key);
      }
    } catch (err) {
      return '';
    }

    return '';
  }

  function renderHerbalCookieEffect(c) {
    let effectId = getHerbalCookieEffectId(c.itemStack);
    if (!effectId || effectId.indexOf(':') === -1) return;

    let parts = effectId.split(':');
    let icon = ResourceLocation.fromNamespaceAndPath(
      parts[0],
      `textures/mob_effect/${parts[1]}.png`
    );

    c.pushPose();
    c.translate(c.xOffset + 7, c.yOffset + 7, 200);
    c.scale(0.5, 0.5);
    Lighting.setupForFlatItems();
    c.drawTexture(icon, 0, 0, 18, 18, 0, 0, 18, 18);
    Lighting.setupFor3DItems();
    c.popPose();
  }

  let herbalCookie = BuiltInRegistries.ITEM.get(
    ResourceLocation.parse('cosmopolitan:herbal_cookie')
  );

  RenderJSEvents.RegisterItemDecorations((event) => {
    if (herbalCookie) {
      event.register(herbalCookie, renderHerbalCookieEffect);
    }
  });
})();
