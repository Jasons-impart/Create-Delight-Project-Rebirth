ServerEvents.recipes((e) => {
  const { vintageimprovements, kubejs, create, createmetallurgy } = e.recipes;
  kubejs
    .shaped('createdelightcore:smart_humidity_regulator', ['ABA', 'CDC', 'AEA'], {
      A: 'create:brass_sheet',
      B: 'create_sa:steam_engine',
      C: 'createdelightcore:steel_sheet',
      D: 'createdelightcore:dryer',
      E: 'createdelightcore:sprinkler',
    })
    .id('createdelightcore:smart_humidity_regulator');

  kubejs
    .shaped('createdelightcore:copper_coil', ['ABA', 'BCB', 'ABA'], {
      A: 'createaddition:copper_wire',
      B: 'create:copper_sheet',
      C: 'createdelightcore:steel_casing',
    })
    .id('createdelightcore:copper_coil');

  {
    let iner = 'createdelightcore:steel_casing';
    create
      .sequenced_assembly('createdelightcore:copper_coil', iner, [
        cd_deploy(iner, [iner, 'createaddition:copper_wire']),
        cd_deploy(iner, [iner, 'create:copper_sheet']),
      ])
      .loops(2)
      .transitionalItem(iner)
      .id('createdelightcore:sequenced_assembly/copper_coil_casing');
  }

  //深层锡矿石因未知原因没有粉碎轮配方，补充粉碎配方
  create
    .crushing(
      [
        'create:crushed_raw_tin',
        CreateItem.of('create:crushed_raw_tin', 0.75),
        CreateItem.of('create:experience_nugget', 0.75),
      ],
      'createdelightcore:deepslate_tin_ore'
    )
    .id('createdelightcore:crushing/crushed_deepslate_tin_ore');

  kubejs
    .shapeless('createdelightcore:phantom_compost', [
      '2x vintagedelight:organic_mash',
      'northstar:moon_sand',
      'northstar:raw_glowstone_ore',
      ['northstar:raw_glowstone_ore', 'farmersdelight:straw'],
      '4x minecraft:bone_meal',
    ])
    .id('createdelightcore:phantom_compost_from_organic_mash');
  kubejs
    .shapeless('createdelightcore:phantom_compost', [
      'northstar:moon_sand',
      '2x minecraft:rotten_flesh',
      '2x northstar:raw_glowstone_ore',
      '4x minecraft:bone_meal',
    ])
    .id('createdelightcore:phantom_compost');
  fermenting(
    e,
    'createdelightcore:luna_soil',
    [
      'createdelightcore:phantom_compost',
      'northstar:enriched_glowstone_ore',
      Fluid.of('netherexp:ectoplasm', 100),
    ],
    600
  );
  kubejs
    .shaped('createdelightcore:quality_absorber', ['ABA', 'ACA', 'AAA'], {
      A: Ingredient.of('#c:plates/bronze'),
      B: 'lightmanscurrency:trading_core',
      C: 'create:rose_quartz',
    })
    .id('createdelightcore:quality_absorber');

  kubejs
    .shaped('createdelightcore:quality_harvest_calibrator_tier_1', ['ABA', 'CDC', 'AEA'], {
      A: 'create:brass_sheet',
      B: 'eclipticseasons:growth_detector',
      C: Ingredient.of('#createdelightcore:life_matter'),
      D: 'createdelightcore:quality_absorber',
      E: 'create:precision_mechanism',
    })
    .id('createdelightcore:quality_harvest_calibrator_tier_1');

  {
    let iner = 'createdelightcore:quality_harvest_calibrator_tier_1';
    create
      .sequenced_assembly('createdelightcore:quality_harvest_calibrator_tier_2', iner, [
        cd_deploy(iner, [iner, 'create:precision_mechanism']),
        cd_deploy(iner, [iner, 'createdelightcore:normal_genetic_seed']),
        create.filling(iner, [iner, Fluid.of('netherexp:ectoplasm', 250)]),
        cd_deploy(iner, [iner, Ingredient.of('#createdelightcore:life_matter')]),
        create.pressing(iner, iner),
      ])
      .transitionalItem(iner)
      .loops(2)
      .id('createdelightcore:sequenced_assembly/quality_harvest_calibrator_tier_2');
  }

  create
    .mechanical_crafting(
      'createdelightcore:quality_harvest_calibrator_tier_3',
      [' A A ', 'BCDCB', ' EFE ', 'BCGCB', ' A A '],
      {
        A: 'create_new_age:overcharged_diamond',
        B: Ingredient.of('#createdelightcore:life_matter'),
        C: 'createdelightcore:pure_genetic_seed',
        D: 'create:experience_block',
        E: 'create:precision_mechanism',
        F: 'createdelightcore:quality_harvest_calibrator_tier_2',
        G: 'createdelightcore:flawless_genetic_seed',
      }
    )
    .id('createdelightcore:mechanical_crafting/quality_harvest_calibrator_tier_3');

  kubejs
    .shaped('createdelightcore:quality_harvest_controller', ['ABA', 'CDC', 'AEA'], {
      A: 'create:brass_sheet',
      B: 'create:mechanical_harvester',
      C: Ingredient.of('#createdelightcore:life_matter'),
      D: 'create:precision_mechanism',
      E: 'create:brass_casing',
    })
    .id('createdelightcore:quality_harvest_controller');

  kubejs
    .shaped('createdelightcore:life_matter_injector', ['ABA', 'CDC', 'AEA'], {
      A: 'create:brass_sheet',
      B: 'create:portable_storage_interface',
      C: 'create:smart_chute',
      D: 'create:precision_mechanism',
      E: 'create:brass_casing',
    })
    .id('createdelightcore:life_matter_injector');

  cutting(e, 'createdelightcore:fire_lily_cluster', '4x iceandfire:fire_lily');
  cutting(e, 'createdelightcore:frost_lily_cluster', '4x iceandfire:frost_lily');
  cutting(e, 'createdelightcore:lightning_lily_cluster', '4x iceandfire:lightning_lily');

  vintageimprovements
    .pressurizing(Fluid.of('createdelightcore:cryo_fuel', 100), [
      Fluid.of('northstar:hydrogen', 250),
      Fluid.of('netherexp:ectoplasm', 250),
    ])
    .secondaryFluidInput(0)
    .id('createdelightcore:pressurizing/cryo_fuel');

  metal_production_line_3(
    e,
    [
      'createdelightcore:forged_steel_block',
      'createdelightcore:forged_steel_ingot',
      'createdelightcore:forged_steel_sheet',
      'createdelightcore:molten_forged_steel',
    ],
    'superheated',
    80
  );

  // 配置模块充能配方（1.21 构造器为 category/module/requirements/charge，改走 e.custom）
  const refillModule = (module, requirements, charge, id) => {
    e.custom({
      type: 'createdelightcore:configuration_module_refill',
      category: 'misc',
      module: { item: module },
      ingredients: requirements.map(([item, count]) => ({
        ingredient: { item: item },
        count: count,
      })),
      charge: charge,
    }).id(id);
  };
  refillModule(
    'createdelightcore:control_configuration_module',
    [['createdelightcore:brass_control_component', 1]],
    4,
    'createdelightcore:control_configuration_module_refill'
  );
  refillModule(
    'createdelightcore:fluid_configuration_module',
    [
      ['createdelightcore:copper_fluid_component', 1],
      ['createdelightcore:sealed_joint_component', 1],
    ],
    8,
    'createdelightcore:fluid_configuration_module_refill'
  );
  refillModule(
    'createdelightcore:kinetic_configuration_module',
    [['createdelightcore:kinetic_transmission_component', 1]],
    4,
    'createdelightcore:kinetic_configuration_module_refill'
  );
  refillModule(
    'createdelightcore:logistics_configuration_module',
    [['createdelightcore:logic_component', 1]],
    4,
    'createdelightcore:logistics_configuration_module_refill'
  );
  refillModule(
    'createdelightcore:structural_configuration_module',
    [['createdelightcore:andesite_structure_component', 1]],
    4,
    'createdelightcore:structural_configuration_module_refill'
  );
});
