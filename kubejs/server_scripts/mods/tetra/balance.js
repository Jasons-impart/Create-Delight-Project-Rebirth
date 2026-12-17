// 移植自 CDR（Create-Delight-Remake）Tetra 平衡方案：
// 禁用 MMT 中过于强力的卷轴配方（超凡铭刻 / 暴击强化 / 技能强化 / 下界合金升级 / 稳固Ⅰ·Ⅱ）。
// CDR 原方案使用 c:false 条件覆盖配方，1.21.1 NeoForge 下改为直接移除同名配方。
if (global.hasMod('tetra') && global.hasMod('more_mod_tetra')) {
  ServerEvents.recipes((event) => {
    [
      'tetra:more_mod_tetra/mmt_over_improvements',
      'tetra:more_mod_tetra/mmt_critical_strike_improvements',
      'tetra:more_mod_tetra/mmt_skill_improvements',
      'tetra:more_mod_tetra/mmt_upgraded_netherite',
      'tetra:more_mod_tetra/forge_hammer/mmt_settled_scroll',
      'tetra:more_mod_tetra/forge_hammer/mmt_high_settled_scroll',
    ].forEach((id) => {
      if (!event.findRecipeIds(id).isEmpty()) {
        event.remove({ id: id });
      }
    });
  });
}
