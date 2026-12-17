ServerEvents.recipes((event) => {
  event.remove({ mod: 'createoreexcavation', type: 'createoreexcavation:vein' });
  event.remove({ mod: 'createoreexcavation', type: 'createoreexcavation:drilling' });
  //主世界金属矿簇
  event.recipes.createoreexcavation
    .vein('{"text": "主世界金属矿簇"}', 'createdelightcore:overworld_metal_ore_cluster')
    .placement(64, 8, 114514)
    .biomeWhitelist('minecraft:is_overworld')
    .id('createdelightcore:overworld_metal_ore_cluster_ore');

  //主世界贵金属矿簇
  event.recipes.createoreexcavation
    .vein('{"text": "主世界贵金属矿簇"}', 'createdelightcore:overworld_noble_metal_ore_cluster')
    .placement(128, 16, 721)
    .biomeWhitelist('minecraft:is_overworld')
    .id('createdelightcore:overworld_noble_metal_ore_cluster_ore');

  //下界矿簇
  event.recipes.createoreexcavation
    .vein('{"text": "下界矿簇"}', 'createdelightcore:nether_ore_cluster')
    .placement(64, 8, 114514)
    .biomeWhitelist('minecraft:is_nether')
    .id('createdelightcore:nether_ore_cluster');

  //月球矿簇
  event.recipes.createoreexcavation
    .vein('{"text": "月球矿簇"}', 'createdelightcore:moon_ore_cluster')
    .placement(64, 8, 114514)
    .biomeWhitelist('northstar:moon_biomes')
    .id('createdelightcore:moon_ore_cluster_ore');

  //火星矿簇
  event.recipes.createoreexcavation
    .vein('{"text": "火星矿簇"}', 'createdelightcore:mars_ore_cluster')
    .placement(64, 8, 114514)
    .biomeWhitelist('northstar:mars_biomes')
    .id('createdelightcore:mars_ore_cluster_ore');

  //火星宝石矿簇
  // event.recipes.createoreexcavation
  //   .vein('{"text": "火星宝石矿簇"}', "createdelightcore:mars_gemstone_cluster")
  //   .placement(128, 16, 721)
  //   .biomeWhitelist("createdelightcore:is_mars")
  //   .id("createdelightcore:mars_gemstone_cluster_ore");

  //水星矿簇
  event.recipes.createoreexcavation
    .vein('{"text": "水星矿簇"}', 'createdelightcore:mercury_ore_cluster')
    .placement(64, 8, 114514)
    .biomeWhitelist('northstar:mercury_biomes')
    .id('createdelightcore:mercury_ore_cluster_ore');

  //金星矿簇
  event.recipes.createoreexcavation
    .vein('{"text": "金星矿簇"}', 'createdelightcore:venus_ore_cluster')
    .placement(128, 16, 721)
    .biomeWhitelist('northstar:venus_biomes')
    .id('createdelightcore:venus_ore_cluster_ore');
  //霜原星矿簇
  // event.recipes.createoreexcavation
  //   .vein('{"text": "霜原星矿簇"}', "createdelightcore:glacio_ore_cluster")
  //   .placement(128, 16, 721)
  //   .biomeWhitelist("createdelightcore:is_glacio")
  //   .id("createdelightcore:glacio_ore_cluster_ore");
  /**
   *
   * @param {OutputItem_|OutputItem_[]} output //矿脉产出
   * @param {string} veinId //矿脉id
   * @param {Internal.FluidStackJS} baseFluid //基础流体（必须要用Fluid.xx指定流体量）
   * @param {number} baseStress //基础应力消耗
   * @param {number} baseProcessingTime //基础工作时间
   * @param {number} level //所需润滑油的最低等级（）
   */
  function drilling(output, veinId, baseFluid, baseStress, baseProcessingTime, level) {
    let fluidArr = [
      'createdelightcore:ice_lubricating_oil',
      'createdelightcore:lubricating_oil',
      baseFluid,
    ];
    let l = fluidArr.length + 1 - level;
    let processingTimeMulti = [0.1, 0.2, 1];
    let stressMulti = [0.5, 0.75, 1];
    let fluidAmountMulti = [0.05, 0.1, 1];
    let drill = [
      'createoreexcavation:netherite_drill',
      'createoreexcavation:diamond_drill',
      'createoreexcavation:drill',
    ];
    for (let index = 0; index < l; index++) {
      let fluid = Fluid.of(fluidArr[index], baseFluid.amount * fluidAmountMulti[index]);

      event.recipes.createoreexcavation
        .drilling(output, veinId, baseProcessingTime * processingTimeMulti[index])
        .fluid(fluid)
        .drill(drill[index])
        .stress(baseStress * stressMulti[index])
        .id(`createdelightcore:${output.split(':')[1]}_using_${fluid.id.split(':')[1]}`);
    }
  }

  drilling(
    'createdelightcore:overworld_metal_ore_cluster',
    'createdelightcore:overworld_metal_ore_cluster_ore',
    Fluid.water(500),
    1024,
    8000,
    1
  );
  drilling(
    'createdelightcore:overworld_noble_metal_ore_cluster',
    'createdelightcore:overworld_noble_metal_ore_cluster_ore',
    Fluid.water(500),
    1536,
    10000,
    1
  );
  drilling(
    'createdelightcore:nether_ore_cluster',
    'createdelightcore:nether_ore_cluster',
    Fluid.lava(500),
    2048,
    12000,
    1
  );
  drilling(
    'createdelightcore:moon_ore_cluster',
    'createdelightcore:moon_ore_cluster_ore',
    Fluid.of('netherexp:ectoplasm', 500),
    1024,
    4000,
    1
  );
  drilling(
    'createdelightcore:mars_ore_cluster',
    'createdelightcore:mars_ore_cluster_ore',
    Fluid.of('netherexp:ectoplasm', 500),
    1536,
    4000,
    2
  );
  // drilling("createdelightcore:mars_gemstone_cluster", "createdelightcore:mars_gemstone_cluster_ore", Fluid.of("netherexp:ectoplasm", 500), 2048, 4000, 2)
  drilling(
    'createdelightcore:mercury_ore_cluster',
    'createdelightcore:mercury_ore_cluster_ore',
    Fluid.lava(1000),
    2048,
    2000,
    3
  );
  drilling(
    'createdelightcore:venus_ore_cluster',
    'createdelightcore:venus_ore_cluster_ore',
    Fluid.lava(500),
    2048,
    8000,
    3
  );
  // drilling("createdelightcore:glacio_ore_cluster", "createdelightcore:glacio_ore_cluster_ore", Fluid.of("netherexp:ectoplasm", 1000), 2048, 2000, 3)
});
