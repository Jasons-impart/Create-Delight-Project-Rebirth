// 移植自参考包 Tetra/recipe.js 第二段：禁用 more_mod_tetra 自带的强力/跨模组配方。
//
// 参考包用 42 个 c:false 桩文件覆盖同名配方；1.21.1 直接按 id 移除即可。
// 1.21.1 的 MMT 把配方目录从 recipes 改到 data/more_mod_tetra/recipes/，且部分 id 换了名字，
// 下面保留的是**该版本 jar 内实际存在**的条目（已逐条核对）。
if (global.hasMod('more_mod_tetra')) {
  ServerEvents.recipes((event) => {
    const disabled = [
      // 基础金属锭
      'more_mod_tetra:blaze_ingot',
      'more_mod_tetra:blue_ice_ingot',
      'more_mod_tetra:bokuka_ingot',
      'more_mod_tetra:bone_ingot',
      'more_mod_tetra:dragon_breath_ingot',
      'more_mod_tetra:electro_charged_ingot',
      'more_mod_tetra:rennshi_ingot',
      'more_mod_tetra:rotten_flesh_ingot',
      'more_mod_tetra:tidal_ingot',
      'more_mod_tetra:wither_bone_ingot',
      'more_mod_tetra:wither_ingot',
      // Alex's Caves 兼容
      'more_mod_tetra:alexscaves/abyssal_ocean_ingot',
      // 明日方舟：参考包禁的是 attainment_point / proof_of_victory 两套，
      // 1.21.1 里同位置换成了各首领锭（含 _2 变体）
      'more_mod_tetra:arknights/frost_nova_ingot',
      'more_mod_tetra:arknights/frost_nova_ingot_2',
      'more_mod_tetra:arknights/gun_knight_patriot_ingot',
      'more_mod_tetra:arknights/gun_knight_patriot_ingot_2',
      'more_mod_tetra:arknights/patriot_ingot',
      'more_mod_tetra:arknights/patriot_ingot_2',
      'more_mod_tetra:arknights/pursuer_ingot',
      'more_mod_tetra:arknights/pursuer_ingot_2',
      'more_mod_tetra:arknights/rosmontis_ingot',
      'more_mod_tetra:arknights/rosmontis_ingot_2',
      // 灾变兼容禁用项；abyssal_core / storm_core 在下方按参考包重写
      'more_mod_tetra:cataclysm/abyssal_ingot',
      'more_mod_tetra:cataclysm/monstrous_core',
      'more_mod_tetra:cataclysm/storm_ingot',
      // 伪匠魂材料
      'more_mod_tetra:fake_tconstruct/fake_alumite_ingot',
      'more_mod_tetra:fake_tconstruct/fake_hepatizon_ingot',
      'more_mod_tetra:fake_tconstruct/fake_manyullyn_ingot',
      'more_mod_tetra:fake_tconstruct/fake_pig_iron_ingot',
      'more_mod_tetra:fake_tconstruct/fake_rose_gold_ingot',
      'more_mod_tetra:fake_tconstruct/fake_rose_golden_silk',
      'more_mod_tetra:fake_tconstruct/fake_silky_cloth',
      // 其他兼容
      'more_mod_tetra:goety/tetra_dark_wand',
      'more_mod_tetra:iron/cloth/sound_magic_cloth',
      'more_mod_tetra:iron/ingot/sound_arcane_ingot',
    ];

    disabled.forEach((id) => {
      if (!event.findRecipeIds(id).isEmpty()) {
        event.remove({ id: id });
      }
    });

    // 灾变核心：参考包把这两条换成由首领掉落物合成的形状配方
    if (global.hasMod('cataclysm')) {
      remove_recipes_id(event, [
        'more_mod_tetra:cataclysm/abyssal_core',
        'more_mod_tetra:cataclysm/storm_core',
      ]);

      event
        .shaped('more_mod_tetra:abyssal_core', ['#', 'A', '#'], {
          '#': 'cataclysm:abyssal_egg',
          A: 'minecraft:diamond',
        })
        .id('more_mod_tetra:cataclysm/abyssal_core');

      event
        .shaped('more_mod_tetra:storm_core', ['###', '#A#', '###'], {
          '#': 'cataclysm:essence_of_the_storm',
          A: 'minecraft:diamond',
        })
        .id('more_mod_tetra:cataclysm/storm_core');
    }
  });
}
