// mmt_curios 卷轴合成 —— 移植自 CDR 的 Tetra/mmt_curios_scrolls.js，适配 Tetra 7.0。
// 卷轴数据统一使用组件 tetra:scroll_data（不再使用 1.20.1 的 BlockEntityTag.data[0]）。
// 注意：mmt_curios 原理图由 createdelightcore 提供，若缺失则卷轴对应的改装不可用。

const mmtCuriosScrollRecipes = [
  [
    'storm_combat',
    '62d9ff',
    'cataclysm:essence_of_the_storm',
    'iceandfire:stymphalian_bird_feather',
    'tetra:pristine_emerald',
  ],
  [
    'hive_guard',
    'f4bf45',
    'the_bumblezone:royal_jelly_bottle',
    'the_bumblezone:glistering_honey_crystal',
    'the_bumblezone:bee_stinger',
  ],
  [
    'path_emblems',
    'b78cff',
    'minecraft:dragon_breath',
    'minecraft:ender_eye',
    'tetra:dragon_sinew',
  ],
  [
    'lunar_arcane',
    '9aa8ff',
    'cataclysm:void_core',
    'minecraft:echo_shard',
    'tetra:pristine_amethyst',
  ],
  [
    'mars_guard',
    'c85b48',
    'cataclysm:monstrous_horn',
    'cataclysm:ancient_metal_ingot',
    'iceandfire:dragonbone',
  ],
  [
    'magnetic_precision',
    'e64f9b',
    'alexscavesup:telecore',
    'alexscavesup:scarlet_neodymium_ingot',
    'iceandfire:lightning_dragon_blood',
  ],
  [
    'ancient_purification',
    '78b35a',
    'blackknightarmor:sun_light_ingot',
    'iceandfire:pixie_dust',
    'alexscavesup:occult_gem',
  ],
  [
    'deep_relic',
    '315d83',
    'blackknightarmor:ghoststeel_ingot',
    'cataclysm:cursium_ingot',
    'alexscavesup:abyssmarine',
  ],
  [
    'astral_dominion',
    'd08cff',
    'blackknightarmor:end_dragon_ingot',
    'blackknightarmor:end_dragon_ingot',
    'cataclysm:void_core',
  ],
];

const mmtCuriosScroll = (key, ribbon) =>
  Item.of('tetra:scroll_rolled', {
    'tetra:scroll_data': {
      key: `mmt_curios/${key}`,
      schematics: [`createdelightcore:mmt_curios/${key}`],
      intricate: false,
      material: 2,
      ribbon: ribbon,
      glyphs: [3, 8, 1, 4],
    },
  });

if (global.hasAllMods(['tetra', 'more_mod_tetra'])) {
  ServerEvents.recipes((event) => {
    mmtCuriosScrollRecipes.forEach(([key, ribbon, upper, sides, lower]) => {
      if (!global.itemExists(upper) || !global.itemExists(sides) || !global.itemExists(lower)) {
        // 材料缺失属预期（对应模组未装），静默跳过
        return;
      }
      try {
        event
          .shaped(mmtCuriosScroll(key, ribbon), [' B ', 'CAC', ' D '], {
            A: 'minecraft:writable_book',
            B: upper,
            C: sides,
            D: lower,
          })
          .id(`createdelightcore:mmt_curios_scrolls/${key}`);
      } catch (err) {
        console.warn(`[CD-Port] mmt_curios 卷轴 ${key} 注册失败：` + err);
      }
    });
  });
}
