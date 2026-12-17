// priority: 790
// Kinetic Pixel（Create Firearms Patch）在 1.21.1 无对应版本。
// 按口径：保留物品注册，仅用于配方的材料/中间产物，不实现任何功能。
// 贴图刻意不挂：保持缺失材质的“乱码”外观，避免被误认成正常物品；
// 只挂 translationKey，让 JEI 里显示可读名称而不是原始 id。
StartupEvents.registry('item', (e) => {
  const IDS = [
    'ammunitionbox',
    'andesitealloycompressionsheet',
    'bambooshell',
    'barrel',
    'barrelloot',
    'barrelreuse',
    'brasscompressionsheet',
    'componenttemplate',
    'emptygascylinder',
    'enderalloycompressionsheet',
    'enderalloyingot',
    'enderalloyingotloot',
    'endercsloot',
    'firearmworktable',
    'gascylinder',
    'graycotton',
    'graycottonseed',
    'heatpoweredfirearmblueprint',
    'kineticpixel',
    'laboratorialfirearmblueprint',
    'magicpoweredfirearmblueprint',
    'nitropropellant',
    'pistonexciter',
    'pistonloot',
    'pressurepoweredfirearmblueprint',
    'shellloot',
    'specialsteelcompressionsheet',
    'specialsteelingot',
    'strikerexciter',
    'strikerloot',
    'tableloot',
    'wastedbarrel',
  ];
  IDS.forEach((id) => {
    const full = 'kinetic_pixel:' + id;
    try {
      if (BuiltInRegistries.ITEM.containsKey(full)) return;
    } catch (err) {
      // 注册表不可用时直接继续尝试注册
    }
    try {
      e.create(full).translationKey('item.kinetic_pixel.' + id);
    } catch (err) {
      console.warn('[kinetic_pixel 占位注册跳过] ' + full + ': ' + err);
    }
  });
});

StartupEvents.registry('block', (e) => {
  const IDS = [
    'graycotton0',
    'graycotton1',
    'graycotton2',
    'graycotton3',
    'graycotton4',
    'graycotton5',
  ];
  IDS.forEach((id) => {
    const full = 'kinetic_pixel:' + id;
    try {
      if (BuiltInRegistries.BLOCK.containsKey(full)) return;
    } catch (err) {
      // 同上
    }
    try {
      e.create(full)
        .soundType('grass')
        .hardness(0)
        .resistance(0)
        .translationKey('block.kinetic_pixel.' + id);
    } catch (err) {
      console.warn('[kinetic_pixel 占位方块跳过] ' + full + ': ' + err);
    }
  });
});
