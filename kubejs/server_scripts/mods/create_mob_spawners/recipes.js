// CDR「基因种子 / 机械刷怪笼」整套移植（create_mob_spawners 1.21 版）。
//
// CDR(1.20.1) -> CDPR(1.21.1) 关键差异：
// 1) 实体/物品命名空间：CDPR 装的是 alexsmobsup / alexscavesup 分支，
//    原 alexsmobs:* / alexscaves:* 需要整体换名；cataclysm:*、minecraft:* 不动。
// 2) 1.21 的 SpawningRecipe 字段：spawnable_entity_whitelist -> whitelist，
//    input 变成 SizedFluidIngredient（amount + ingredient）。
// 3) 培养液 NBT 全部收进 minecraft:custom_data 组件（CDC 的 GeneticCultureFluidType 读这个）。
// 4) 概率产物用 CreateItem.of；真空冷冻的 16x 产物沿用 KubeJS 字符串写法。

const $SpawnerRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
const $SpawnerDataComponents = Java.loadClass('net.minecraft.core.component.DataComponents');
const $SpawnerCustomData = Java.loadClass('net.minecraft.world.item.component.CustomData');
const $SpawnerCompoundTag = Java.loadClass('net.minecraft.nbt.CompoundTag');
const $SpawnerRL = Java.loadClass('net.minecraft.resources.ResourceLocation');

function cdSpawnerEntityId(id) {
  const s = String(id);
  if (s.startsWith('alexsmobs:')) return 'alexsmobsup:' + s.substring('alexsmobs:'.length);
  if (s.startsWith('alexscaves:')) return 'alexscavesup:' + s.substring('alexscaves:'.length);
  return s;
}

// 1.21 的 Cataclysm 移除了 urchinkin，其余 id 已按 jar 语言键逐个核对过。
const CDR_MISSING_ENTITIES = ['cataclysm:urchinkin'];

// 1.21 的 create.mixing 会把 "12x #tag" 读成流体标签（超过 2 个流体输入直接报错），
// 也不能直接塞 Ingredient 对象；而 CDC 2.0.0.7 的 life_matter 标签在配方解析阶段还是空的，
// 所以这里直接重复具体物品 id，语义与 CDR 的标签一致（标签里只有这一个物品）。
function cdSpawnerRepeatIngredient(tag, count) {
  var list = [];
  for (var i = 0; i < count; i++) list.push(tag);
  return list;
}

function cdSpawnerItemExists(id) {
  try {
    return global.itemExists(String(id));
  } catch (err) {
    return false;
  }
}

function cdSpawnerFluidExists(id) {
  try {
    return global.fluidExists(String(id));
  } catch (err) {
    return false;
  }
}

function cdSpawnerCultureStack(data) {
  const stack = Fluid.of('createdelightcore:genetic_culture', 1000);
  const tag = new $SpawnerCompoundTag();
  tag.putString('Variant', data.Variant);
  tag.putString('Grade', data.Grade);
  tag.putString('Lineage', data.Lineage);
  tag.putString('Color', data.Color);
  tag.putString('Name', data.Name);
  stack.set($SpawnerDataComponents.CUSTOM_DATA, $SpawnerCustomData.of(tag));
  return stack;
}

ServerEvents.recipes((e) => {
  if (!global.hasAllMods(['create_mob_spawners', 'createdelightcore', 'create'])) return;
  if (!cdSpawnerItemExists('create_mob_spawners:empty_soul_catcher')) return;
  if (!cdSpawnerFluidExists('createdelightcore:genetic_culture')) return;

  const { create, vintageimprovements, kubejs } = e.recipes;

  remove_recipes_id(e, [
    'create_mob_spawners:empty_soul_catcher',
    'create_mob_spawners:mechanical_crafting/mechanical_spawner',
    'create_mob_spawners:spawning/long_regeneration_lingering',
    'create_mob_spawners:spawning/long_regeneration_regular',
    'create_mob_spawners:spawning/long_regeneration_splash',
    'create_mob_spawners:spawning/regeneration_lingering',
    'create_mob_spawners:spawning/regeneration_regular',
    'create_mob_spawners:spawning/regeneration_splash',
    'create_mob_spawners:spawning/strong_regeneration_lingering',
    'create_mob_spawners:spawning/strong_regeneration_regular',
    'create_mob_spawners:spawning/strong_regeneration_splash',
  ]);

  kubejs
    .shaped('create_mob_spawners:empty_soul_catcher', ['ABA', 'CDC', 'AEA'], {
      A: 'vintageimprovements:bronze_sheet',
      B: 'minecraft:shulker_shell',
      C: 'create:precision_mechanism',
      D: 'alexscavesup:amber_monolith',
      E: 'createdelightcore:refined_genetic_seed',
    })
    .id('createdelightcore:empty_soul_catcher');

  create
    .mechanical_crafting(
      'create_mob_spawners:mechanical_spawner',
      ['ABCBA', 'DEFED', 'DEGED', 'DEHED', 'ABCBA'],
      {
        A: 'vintageimprovements:bronze_sheet',
        B: 'create:brass_casing',
        C: 'create:shaft',
        D: 'minecraft:chain',
        E: 'createdelightcore:bronze_ingot',
        F: 'minecraft:end_crystal',
        G: 'alexscavesup:amber_monolith',
        H: 'createdelightcore:pure_genetic_seed',
      }
    )
    .id('createdelightcore:mechanical_crafting/mechanical_spawner');

  // 劣质种子：生物质压成，消耗 250 mB 灵质
  const inferiorInput = [];
  for (let i = 0; i < 8; i++) inferiorInput.push('createaddition:biomass');
  inferiorInput.push('ae2:singularity');
  if (global.hasMod('vintageimprovements') && cdSpawnerFluidExists('netherexp:ectoplasm')) {
    vintageimprovements
      .vacuumizing(
        '16x createdelightcore:inferior_genetic_seed',
        inferiorInput.concat(Fluid.of('netherexp:ectoplasm', 250))
      )
      .id('createdelightcore:vacuumizing/inferior_genetic_seed');
  }

  // 种子升阶：每次消耗生命物质 + 灵质，概率产出高一档种子
  const seedUpgrades = [
    ['inferior', 'normal', 1, 0.7, 250],
    ['normal', 'refined', 3, 0.75, 300],
    ['refined', 'pure', 8, 0.82, 400],
  ];
  seedUpgrades.forEach(([inputTier, outputTier, lifeMatter, chance, ectoplasm]) => {
    if (!cdSpawnerFluidExists('netherexp:ectoplasm')) return;
    create
      .mixing(
        [CreateItem.of(`createdelightcore:${outputTier}_genetic_seed`, chance)],
        [`createdelightcore:${inputTier}_genetic_seed`]
          .concat(cdSpawnerRepeatIngredient('createdelightcore:life_matter', lifeMatter))
          .concat([Fluid.of('netherexp:ectoplasm', ectoplasm)])
      )
      .heated()
      .id(`createdelightcore:mixing/${outputTier}_genetic_seed`);
  });

  if (
    cdSpawnerFluidExists('create_dragons_plus:dragon_breath') &&
    cdSpawnerFluidExists('netherexp:ectoplasm')
  ) {
    create
      .mixing(
        'createdelightcore:flawless_genetic_seed',
        ['createdelightcore:pure_genetic_seed']
          .concat(cdSpawnerRepeatIngredient('createdelightcore:life_matter', 12))
          .concat([
            Fluid.of('create_dragons_plus:dragon_breath', 250),
            Fluid.of('netherexp:ectoplasm', 500),
          ])
      )
      .superheated()
      .id('createdelightcore:mixing/flawless_genetic_seed');
  }

  const gradeStats = {
    inferior: { amount: 250, ticks: 160 },
    normal: { amount: 200, ticks: 140 },
    refined: { amount: 150, ticks: 120 },
    pure: { amount: 125, ticks: 100 },
    flawless: { amount: 100, ticks: 80 },
  };

  const cultureLineages = [
    {
      grade: 'inferior',
      lineage: 'livestock',
      marker: 'minecraft:wheat',
      color: '#78A95A',
      entities: [
        'minecraft:chicken',
        'minecraft:cow',
        'minecraft:pig',
        'minecraft:rabbit',
        'minecraft:sheep',
      ],
    },
    {
      grade: 'inferior',
      lineage: 'wildlife',
      marker: 'minecraft:sweet_berries',
      color: '#9CB66B',
      entities: [
        'minecraft:bee',
        'minecraft:fox',
        'minecraft:horse',
        'minecraft:panda',
        'minecraft:parrot',
        'minecraft:wolf',
        'alexsmobs:gazelle',
        'alexsmobs:roadrunner',
        'alexsmobs:raccoon',
        'alexsmobs:crow',
      ],
    },
    {
      grade: 'normal',
      lineage: 'surface_hostile',
      marker: 'minecraft:gunpowder',
      color: '#6E8A5A',
      entities: [
        'minecraft:cave_spider',
        'minecraft:creeper',
        'minecraft:silverfish',
        'minecraft:slime',
        'minecraft:spider',
        'minecraft:witch',
      ],
    },
    {
      grade: 'normal',
      lineage: 'undead',
      marker: 'minecraft:bone',
      color: '#8A8A78',
      entities: [
        'minecraft:drowned',
        'minecraft:husk',
        'minecraft:phantom',
        'minecraft:skeleton',
        'minecraft:stray',
        'minecraft:zombie',
      ],
    },
    {
      grade: 'normal',
      lineage: 'aquatic',
      marker: 'minecraft:prismarine_shard',
      color: '#4E9FB8',
      entities: [
        'alexsmobs:catfish',
        'alexsmobs:flying_fish',
        'alexsmobs:frilled_shark',
        'alexsmobs:lobster',
        'alexsmobs:mantis_shrimp',
        'alexscaves:lanternfish',
        'alexscaves:radgill',
        'alexscaves:sea_pig',
      ],
    },
    {
      grade: 'refined',
      lineage: 'nether',
      marker: 'minecraft:blaze_powder',
      color: '#D6653A',
      entities: [
        'minecraft:blaze',
        'minecraft:ghast',
        'minecraft:magma_cube',
        'minecraft:piglin',
        'minecraft:wither_skeleton',
        'minecraft:zombified_piglin',
        'alexsmobs:crimson_mosquito',
        'alexsmobs:soul_vulture',
      ],
    },
    {
      grade: 'refined',
      lineage: 'end',
      marker: 'minecraft:chorus_fruit',
      color: '#8B62C8',
      entities: [
        'minecraft:enderman',
        'minecraft:endermite',
        'alexsmobs:cosmic_cod',
        'alexsmobs:endergrade',
        'alexsmobs:enderiophage',
        'alexsmobs:mimicube',
        'alexsmobs:spectre',
      ],
    },
    {
      grade: 'refined',
      lineage: 'cave',
      marker: 'minecraft:glow_berries',
      color: '#B08A56',
      entities: [
        'alexscaves:ferrouslime',
        'alexscaves:gammaroach',
        'alexscaves:gloomoth',
        'alexscaves:notor',
        'alexscaves:subterranodon',
        'alexscaves:trilocaris',
        'alexscaves:vallumraptor',
        'alexscaves:vesper',
      ],
    },
    {
      grade: 'pure',
      lineage: 'rare',
      marker: 'minecraft:emerald',
      color: '#63B7D6',
      entities: [
        'minecraft:evoker',
        'minecraft:guardian',
        'minecraft:shulker',
        'minecraft:vindicator',
      ],
    },
    {
      grade: 'pure',
      lineage: 'anomaly',
      marker: 'alexscaves:uranium_shard',
      color: '#58C1A5',
      entities: [
        'alexscaves:brainiac',
        'alexscaves:caniac',
        'alexscaves:deep_one',
        'alexscaves:deep_one_knight',
        'alexscaves:gumbeeper',
        'alexscaves:nucleeper',
        'alexscaves:teletor',
        'alexscaves:underzealot',
      ],
    },
    {
      grade: 'pure',
      lineage: 'cataclysm',
      marker: 'cataclysm:black_steel_ingot',
      color: '#B65A70',
      entities: [
        'cataclysm:deepling',
        'cataclysm:deepling_angler',
        'cataclysm:draugr',
        'cataclysm:endermaptera',
        'cataclysm:ignited_berserker',
        'cataclysm:ignited_revenant',
        'cataclysm:koboleton',
        'cataclysm:urchinkin',
      ],
    },
    {
      grade: 'flawless',
      lineage: 'rare',
      marker: 'minecraft:emerald',
      color: '#9BE5FF',
      entities: [
        'minecraft:evoker',
        'minecraft:guardian',
        'minecraft:shulker',
        'minecraft:vindicator',
      ],
    },
    {
      grade: 'flawless',
      lineage: 'anomaly',
      marker: 'alexscaves:uranium_shard',
      color: '#83F0D0',
      entities: [
        'alexscaves:brainiac',
        'alexscaves:caniac',
        'alexscaves:deep_one',
        'alexscaves:deep_one_knight',
        'alexscaves:gumbeeper',
        'alexscaves:nucleeper',
        'alexscaves:teletor',
        'alexscaves:underzealot',
      ],
    },
    {
      grade: 'flawless',
      lineage: 'cataclysm',
      marker: 'cataclysm:black_steel_ingot',
      color: '#F08BA5',
      entities: [
        'cataclysm:deepling',
        'cataclysm:deepling_angler',
        'cataclysm:draugr',
        'cataclysm:endermaptera',
        'cataclysm:ignited_berserker',
        'cataclysm:ignited_revenant',
        'cataclysm:koboleton',
        'cataclysm:urchinkin',
      ],
    },
  ];

  const skipped = [];

  cultureLineages.forEach((culture) => {
    const stats = gradeStats[culture.grade];
    if (!stats) return;
    if (!cdSpawnerItemExists(culture.marker)) return;
    if (!cdSpawnerFluidExists('netherexp:ectoplasm')) return;

    const entities = [];
    culture.entities.forEach((rawId) => {
      const id = cdSpawnerEntityId(rawId);
      if (CDR_MISSING_ENTITIES.indexOf(id) < 0) {
        entities.push(id);
      } else if (!skipped.includes(id)) {
        skipped.push(id);
      }
    });
    if (entities.length === 0) return;

    const recipeName = `${culture.grade}_${culture.lineage}_genetic_culture`;
    const data = {
      Variant: `${culture.grade}/${culture.lineage}`,
      Grade: culture.grade,
      Lineage: culture.lineage,
      Color: culture.color,
      Name: `fluid.createdelightcore.${recipeName}`,
    };

    create
      .mixing(cdSpawnerCultureStack(data), [
        `createdelightcore:${culture.grade}_genetic_seed`,
        culture.marker,
        Fluid.of('netherexp:ectoplasm', 250),
      ])
      .heated()
      .id(`createdelightcore:mixing/${recipeName}`);

    e.custom({
      type: 'create_mob_spawners:spawning',
      input: {
        amount: stats.amount,
        ingredient: {
          type: 'neoforge:components',
          components: {
            'minecraft:custom_data': data,
          },
          fluids: 'createdelightcore:genetic_culture',
          strict: true,
        },
      },
      particle_color: culture.color,
      spawn_ticks_at_max_speed: stats.ticks,
      additional_spawn_attempts: 0,
      whitelist: entities,
    }).id(`createdelightcore:spawning/${recipeName}`);
  });

  if (skipped.length > 0) {
    console.info(`[SpawnerPort] skipped missing entity types: ${skipped.join(',')}`);
  }
});
