// 传奇卷轴（Titan）合成配方 —— 移植自 CDR 的 Tetra/legend_scrolls.js。
// Tetra 7.0 变化：
//   1. 卷轴数据从 1.20.1 的 BlockEntityTag.data[0] 改为组件 tetra:scroll_data；
//   2. 2.4.22 的 titan 原理图路径为 tetra:shared/more_mod_tetra/titan/<key>_up。
// 注意：常量必须声明在脚本最外层，KubeJS 7（Rhino）不允许在顶层 if 块内用 const，否则会报 redeclaration of var。

const legendScrolls = [
  // key, ribbon, 上, 左右, 下
  [
    'the_legend_scroll_of_death_titan',
    '9933ff',
    'cataclysm:cursed_eye',
    'cataclysm:cursium_ingot',
    'createdelightcore:dread_heart',
  ],
  [
    'the_legend_scroll_of_earth_titan',
    'ffff66',
    'cataclysm:monstrous_horn',
    'cataclysm:ancient_metal_ingot',
    'alexscavesup:tectonic_shard',
  ],
  [
    'the_legend_scroll_of_law_titan',
    '37f3ff',
    'cataclysm:flame_eye',
    'cataclysm:ignitium_ingot',
    'cataclysm:burning_ashes',
  ],
  [
    'the_legend_scroll_of_ocean_titan',
    '3333ff',
    'cataclysm:abyssal_sacrifice',
    'more_mod_tetra:abyssal_ingot',
    'cataclysm:crystallized_coral',
  ],
  [
    'the_legend_scroll_of_passage_titan',
    'ff0000',
    'cataclysm:flame_eye',
    'cataclysm:void_eye',
    'minecraft:ender_eye',
  ],
  [
    'the_legend_scroll_of_reason_titan',
    '00ff55',
    'cataclysm:void_core',
    'minecraft:echo_shard',
    'tetra:pristine_emerald',
  ],
  [
    'the_legend_scroll_of_romance_titan',
    '62ff62',
    'the_bumblezone:essence_of_the_bees',
    'more_mod_tetra:golden_silk',
    'blackknightarmor:end_dragon_blood',
  ],
  [
    'the_legend_scroll_of_sky_titan',
    '00ff00',
    'blackknightarmor:end_dragon_blood',
    'tetra:dragon_sinew',
    'cataclysm:essence_of_the_storm',
  ],
  [
    'the_legend_scroll_of_time_titan',
    'ff33ff',
    'minecraft:echo_shard',
    'alexscavesup:immortal_embryo',
    'blackknightarmor:end_dragon_ingot',
  ],
  [
    'the_legend_scroll_of_trickery_titan',
    '4400cd',
    'cataclysm:ancient_metal_ingot',
    'alexscavesup:occult_gem',
    'alexscavesup:amber_curiosity',
  ],
  [
    'the_legend_scroll_of_worldbearing_titan',
    '39e5ff',
    'blackknightarmor:end_dragon_ingot',
    'cataclysm:void_core',
    'minecraft:nether_star',
  ],
];

const scrollOf = (key, ribbon) =>
  Item.of('tetra:scroll_rolled', {
    'tetra:scroll_data': {
      key: `shared/more_mod_tetra/titan/${key}_up`,
      schematics: [`tetra:shared/more_mod_tetra/titan/${key}_up`],
      intricate: false,
      material: 2,
      ribbon: ribbon,
      glyphs: [3, 8, 1, 4],
    },
  });

if (global.hasAllMods(['tetra', 'more_mod_tetra'])) {
  ServerEvents.recipes((event) => {
    legendScrolls.forEach(([key, ribbon, top, sides, bottom]) => {
      // 参考包里的 strife 卷轴在 2.4.22 没有对应原理图，跳过
      if (!global.itemExists(top) || !global.itemExists(sides) || !global.itemExists(bottom)) {
        // 材料缺失属预期（对应模组未装），静默跳过
        return;
      }

      try {
        event
          .shaped(scrollOf(key, ribbon), [' B ', 'CAC', ' D '], {
            A: 'minecraft:writable_book',
            B: top,
            C: sides,
            D: bottom,
          })
          .id(`tetra:more_mod_tetra/the_legend_scroll/titan/${key}`);
      } catch (err) {
        console.warn(`[CD-Port] 传奇卷轴 ${key} 注册失败：` + err);
      }
    });
  });
}
