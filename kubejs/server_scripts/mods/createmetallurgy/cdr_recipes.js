ServerEvents.recipes((e) => {
  remove_recipes_id(e, [
    'createmetallurgy:sequenced_assembly/industrial_crucible',
    'createmetallurgy:crafting/materials/sandpaper_belt',
    'createmetallurgy:crushing/raw_wolframite',
    'createmetallurgy:crushing/raw_tungsten', //防御性写法，以防哪天冶金学作者心血来潮改id
    'createmetallurgy:alloying/necromium',
    'create:fill_minecraft_bucket_with_createmetallurgy_molten_necromium',
    '/createmetallurgy:splashing\/dirty_.*/',
  ]);
  e.replaceInput(
    { id: 'createmetallurgy:crafting/materials/tungsten_wire_spool' },
    'minecraft:stick',
    'createaddition:spool'
  );
  e.replaceInput(
    { id: 'createmetallurgy:crafting/materials/graphite' },
    'minecraft:coal',
    Ingredient.of('#minecraft:coals')
  );
  const { createmetallurgy, create, minecraft, vintageimprovements, kubejs } = e.recipes;
  kubejs
    .shaped('createmetallurgy:sandpaper_belt', ['AAA', 'A A', 'AAA'], {
      A: Ingredient.of('#create:sandpaper'),
    })
    .id('createdelightcore:crafting/materials/sandpaper_belt');
  metal_production_line_5(e, [
    'createmetallurgy:dirty_copper_dust',
    'createmetallurgy:copper_dust',
    'create:crushed_raw_copper',
    'minecraft:raw_copper',
    'create:copper_nugget',
  ]);
  metal_production_line_5(e, [
    'createmetallurgy:dirty_iron_dust',
    'createmetallurgy:iron_dust',
    'create:crushed_raw_iron',
    'minecraft:raw_iron',
    'minecraft:iron_nugget',
  ]);
  metal_production_line_5(e, [
    'createmetallurgy:dirty_gold_dust',
    'createmetallurgy:gold_dust',
    'create:crushed_raw_gold',
    'minecraft:raw_gold',
    'minecraft:gold_nugget',
  ]);
  metal_production_line_5(e, [
    'createmetallurgy:dirty_tungsten_dust',
    'createmetallurgy:tungsten_dust',
    'createmetallurgy:crushed_raw_tungsten',
    'createmetallurgy:raw_tungsten',
    'createmetallurgy:tungsten_nugget',
  ]);
  metal_production_line_5(e, [
    'createmetallurgy:dirty_zinc_dust',
    'createmetallurgy:zinc_dust',
    'create:crushed_raw_zinc',
    'create:raw_zinc',
    'create:zinc_nugget',
  ]);
  metal_production_line_5(e, [
    'createdelightcore:dirty_tin_dust',
    'createdelightcore:tin_dust',
    'create:crushed_raw_tin',
    'createdelightcore:raw_tin',
    'createdelightcore:tin_nugget',
  ]);
  metal_production_line_5(e, [
    'createdelightcore:dirty_silver_dust',
    'createdelightcore:silver_dust',
    'create:crushed_raw_silver',
    'iceandfire:raw_silver',
    'iceandfire:silver_nugget',
  ]);

  remove_recipes_id(e, [
    'createmetallurgy:alloying/netherite',
    'createmetallurgy:alloying/steel',
    'createmetallurgy:alloying/electrum',
    'createmetallurgy:alloying/brass',
  ]);

  e.replaceInput(
    { mod: 'createmetallurgy', not: 'createmetallurgy:alloying/obdurium' },
    'create:andesite_alloy',
    'createdeco:industrial_iron_ingot'
  );
  e.replaceInput(
    { output: 'createmetallurgy:coke' },
    Ingredient.of('#c:ores/coal'),
    Ingredient.of('#minecraft:coals')
  );
  kubejs
    .shapeless('createmetallurgy:refractory_mortar', [
      'minecraft:water_bucket',
      '6x #minecraft:sand',
      '2x minecraft:clay_ball',
    ])
    .replaceIngredient('minecraft:water_bucket', 'minecraft:bucket')
    .id('createdelightcore:refractory_mortar');
  createmetallurgy
    .alloying(Fluid.of('createmetallurgy:molten_netherite', 30), [
      Fluid.of('createmetallurgy:molten_gold', 90),
      'netherite_scrap',
    ])
    .heatRequirement('superheated')
    .id('createdelightcore:alloying/netherite');
  createmetallurgy
    .alloying(Fluid.of('createmetallurgy:molten_steel', 270), [
      Fluid.of('createmetallurgy:molten_iron', 270),
      Ingredient.of('#c:coal_coke'),
    ])
    .heatRequirement('superheated')
    .id('createdelightcore:alloying/steel');

  createmetallurgy
    .alloying(Fluid.of('createmetallurgy:molten_electrum', 30), [
      Fluid.of('createmetallurgy:molten_silver', 15),
      Fluid.of('createmetallurgy:molten_gold', 15),
    ])
    .processingTime(40)
    .heatRequirement('heated')
    .id('createdelightcore:alloying/electrum');
  createmetallurgy
    .alloying(Fluid.of('createmetallurgy:molten_brass', 30), [
      Fluid.of('createmetallurgy:molten_zinc', 15),
      Fluid.of('createmetallurgy:molten_copper', 15),
    ])
    .processingTime(40)
    .heatRequirement('heated')
    .id('createdelightcore:alloying/molten_brass');
  createmetallurgy
    .alloying(Fluid.of('createmetallurgy:molten_obdurium', 150), [
      Fluid.of('createdelightcore:molten_andesite', 90),
      Fluid.of('createmetallurgy:molten_tungsten', 60),
    ])
    .heatRequirement('superheated')
    .id('createdelightcore:alloying/molten_obdurium_from_fluid');

  e.recipes.create
    .mixing(Fluid.of('createmetallurgy:molten_bronze', 40), [
      Fluid.of('createmetallurgy:molten_tin', 10),
      Fluid.of('createmetallurgy:molten_copper', 30),
    ])
    .processingTime(150)
    .heatRequirement('heated')
    .id('createdelightcore:mixing/alloying_bronze');
  e.recipes.create
    .mixing(Fluid.of('createmetallurgy:molten_electrum', 30), [
      Fluid.of('createmetallurgy:molten_silver', 15),
      Fluid.of('createmetallurgy:molten_gold', 15),
    ])
    .processingTime(100)
    .heatRequirement('heated')
    .id('createdelightcore:mixing/molten_electrum');
  e.recipes.create
    .mixing(Fluid.of('createmetallurgy:molten_brass', 30), [
      Fluid.of('createmetallurgy:molten_copper', 15),
      Fluid.of('createmetallurgy:molten_zinc', 15),
    ])
    .processingTime(150)
    .heatRequirement('heated')
    .id('createdelightcore:mixing/alloying_brass');
  e.recipes.create
    .mixing(Fluid.of('createdelightcore:molten_andesite', 270), [
      'minecraft:andesite',
      Fluid.of('createmetallurgy:molten_iron', 20),
    ])
    .processingTime(50)
    .heatRequirement('heated')
    .id('createdelightcore:mixing/andesite_alloyed_from_iron');
  e.recipes.create
    .mixing(Fluid.of('createdelightcore:molten_andesite', 270), [
      'minecraft:andesite',
      Fluid.of('createmetallurgy:molten_zinc', 20),
    ])
    .processingTime(50)
    .heatRequirement('heated')
    .id('createdelightcore:mixing/andesite_alloyed_from_zinc');
  e.recipes.create
    .pressing('createdelightcore:steel_sheet', 'createmetallurgy:steel_ingot')
    .id('createdelightcore:pressing/steel_ingot');
  e.recipes.create
    .pressing('createmetallurgy:tungsten_sheet', 'createmetallurgy:tungsten_ingot')
    .id('createdelightcore:pressing/tungsten_sheet');
  e.recipes.createmetallurgy
    .casting_in_table(
      'createdelightcore:steel_sheet',
      [Fluid.of('createmetallurgy:molten_steel', 90), 'createmetallurgy:graphite_plate_mold'],
      100,
      false
    )
    .id('createdelightcore:casting_in_table/steel/plate');
  e.recipes.vintageimprovements
    .pressurizing('createmetallurgy:graphite', [
      Ingredient.of('#c:coal_coke'),
      Ingredient.of('#c:coal_coke'),
      'minecraft:clay_ball',
    ])
    .superheated()
    .id('createdelightcore:pressurizing/graphite');
  {
    let iner = 'createmetallurgy:incomplete_industrial_crucible';
    let tank = Ingredient.of([
      'fluidlogistics:multi_fluid_tank',
      'fluidlogistics:horizontal_multi_fluid_tank',
    ]);

    e.recipes.create
      .sequenced_assembly('createmetallurgy:industrial_crucible', tank, [
        cd_step_pressing(iner, iner),
        cd_step_deploying(iner, iner, 'createmetallurgy:refractory_mortar'),
        cd_step_deploying(iner, iner, Ingredient.of('#c:plates/obdurium')),
        e.recipes.createmetallurgy.grinding(iner, iner),
      ])
      .loops(1)
      .transitionalItem('createmetallurgy:incomplete_industrial_crucible')
      .id('createdelightcore:sequenced_assembly/industrial_crucible');
  }
  vintageimprovements
    .hammering('createmetallurgy:obdurium_sheet', Ingredient.of('#c:ingots/obdurium'))
    .id('createdelightcore:hammering/obdurium_sheet');
});
