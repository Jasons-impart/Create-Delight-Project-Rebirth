// 冶金生产线公共函数（移植自 CDR 1.20.1 的 util/metallurgy.js）。
// 1.21.1 适配点：
//   - event.recipes.kubejs.shapeless -> event.shapeless
//   - Item.of(x).withChance(p) -> CreateItem.of(x, p)（Create 概率产物）
//   - forge:sulfuric_acid -> c:sulfuric_acid
//   - 源文件里两条 createdelight.small_centrifugation 属于 MBD2 机器配方，1.21 由
//     createdelightcore 的 mbd2 snbt 提供，这里不再重复注册。

/**
 * @param {Internal.RecipesEventJS_} event
 * @param {InputItem_[]} metal // block, ingot, nugget, plate, fluid
 * @param {String} heat // heated, superheated
 * @param {number} time
 */
function metal_production_line(event, metal, heat, time) {
  let bulk = event.recipes.createmetallurgy
    .bulk_melting(Fluid.of(`${metal[4]}`, 810), metal[0])
    .minHeatRequirement(6)
    .processingTime(100);
  if (heat == 'superheated') bulk.minHeatRequirement(9);
  bulk.id(`createdelight:bulk_melting/${metal[0].split(':')[1]}`);

  event.recipes.createmetallurgy
    .melting(Fluid.of(`${metal[4]}`, 90), metal[1])
    .heatRequirement(heat)
    .processingTime(time)
    .id(`createdelight:melting/${metal[1].split(':')[1]}`);
  event.recipes.createmetallurgy
    .melting(Fluid.of(`${metal[4]}`, 10), metal[2])
    .heatRequirement(heat)
    .processingTime(0.5 * time)
    .id(`createdelight:melting/${metal[2].split(':')[1]}`);
  event.recipes.createmetallurgy
    .melting(Fluid.of(`${metal[4]}`, 90), metal[3])
    .heatRequirement(heat)
    .processingTime(time)
    .id(`createdelight:melting/${metal[3].split(':')[1]}`);
  event.recipes.createmetallurgy
    .casting_in_basin(metal[0], Fluid.of(`${metal[4]}`, 810))
    .processingTime(2 * time)
    .id(`createdelight:casting_in_basin/${metal[0].split(':')[1]}`);
  event.recipes.createmetallurgy
    .casting_in_table(metal[1], [
      Fluid.of(`${metal[4]}`, 90),
      'createmetallurgy:graphite_ingot_mold',
    ])
    .processingTime(time)
    .id(`createdelight:casting_in_table/${metal[1].split(':')[1]}`);
  event.recipes.createmetallurgy
    .casting_in_table(metal[2], [
      Fluid.of(`${metal[4]}`, 10),
      'createmetallurgy:graphite_nugget_mold',
    ])
    .processingTime(0.5 * time)
    .id(`createdelight:casting_in_table/${metal[2].split(':')[1]}`);
  event.recipes.createmetallurgy
    .casting_in_table(metal[3], [
      Fluid.of(`${metal[4]}`, 90),
      'createmetallurgy:graphite_plate_mold',
    ])
    .processingTime(time)
    .id(`createdelight:casting_in_table/${metal[3].split(':')[1]}`);
  event
    .shapeless(metal[0], `9x ${metal[1]}`)
    .id(`createdelight:crafting/${metal[1].split(':')[1]}_2_${metal[0].split(':')[1]}`);
  event
    .shapeless(`9x ${metal[1]}`, metal[0])
    .id(`createdelight:crafting/${metal[0].split(':')[1]}_2_${metal[1].split(':')[1]}`);
  event
    .shapeless(metal[1], `9x ${metal[2]}`)
    .id(`createdelight:crafting/${metal[2].split(':')[1]}_2_${metal[1].split(':')[1]}`);
  event
    .shapeless(`9x ${metal[2]}`, metal[1])
    .id(`createdelight:crafting/${metal[1].split(':')[1]}_2_${metal[2].split(':')[1]}`);
  event.recipes.create
    .sequenced_assembly(`9x ${metal[3]}`, metal[0], [
      event.recipes.vintageimprovements.hammering(metal[0], metal[0]),
      event.recipes.create.cutting(metal[0], metal[0]),
    ])
    .loops(1)
    .transitionalItem(metal[0])
    .id(`createdelight:sequenced_assembly/${metal[0].split(':')[1]}_to_${metal[3].split(':')[1]}`);
}

/**
 * @param {Internal.RecipesEventJS_} event
 * @param {InputItem_[]} metal // block, ingot, plate, fluid
 * @param {String} heat
 * @param {number} time
 */
function metal_production_line_3(event, metal, heat, time) {
  let bulk = event.recipes.createmetallurgy
    .bulk_melting(Fluid.of(`${metal[3]}`, 810), metal[0])
    .minHeatRequirement(6)
    .processingTime(100);
  if (heat == 'superheated') bulk.minHeatRequirement(9);
  bulk.id(`createdelight:bulk_melting/${metal[0].split(':')[1]}`);

  event.recipes.createmetallurgy
    .melting(Fluid.of(`${metal[3]}`, 90), metal[1])
    .heatRequirement(heat)
    .processingTime(0.5 * time)
    .id(`createdelight:melting/${metal[1].split(':')[1]}`);
  event.recipes.createmetallurgy
    .melting(Fluid.of(`${metal[3]}`, 90), metal[2])
    .heatRequirement(heat)
    .processingTime(time)
    .id(`createdelight:melting/${metal[2].split(':')[1]}`);
  event.recipes.createmetallurgy
    .casting_in_basin(metal[0], Fluid.of(`${metal[3]}`, 810))
    .processingTime(2 * time)
    .id(`createdelight:casting_in_basin/${metal[0].split(':')[1]}`);
  event.recipes.createmetallurgy
    .casting_in_table(metal[1], [
      Fluid.of(`${metal[3]}`, 90),
      'createmetallurgy:graphite_ingot_mold',
    ])
    .processingTime(time)
    .id(`createdelight:casting_in_table/${metal[1].split(':')[1]}`);
  event.recipes.createmetallurgy
    .casting_in_table(metal[2], [
      Fluid.of(`${metal[3]}`, 90),
      'createmetallurgy:graphite_plate_mold',
    ])
    .processingTime(time)
    .id(`createdelight:casting_in_table/${metal[2].split(':')[1]}`);
  event.recipes.create
    .sequenced_assembly(`9x ${metal[2]}`, metal[0], [
      event.recipes.vintageimprovements.hammering(metal[0], metal[0]),
      event.recipes.create.cutting(metal[0], metal[0]),
    ])
    .loops(1)
    .transitionalItem(metal[0])
    .id(`createdelight:sequenced_assembly/${metal[0].split(':')[1]}_to_${metal[2].split(':')[1]}`);
}

/**
 * @type {Map<OutputItem_, [InputItem_, number]>}
 */
let byProductMap = new Map();
byProductMap.set('createmetallurgy:iron_dust', ['minecraft:redstone', 0.75]);
byProductMap.set('createmetallurgy:copper_dust', ['minecraft:clay_ball', 0.5]);
byProductMap.set('createmetallurgy:zinc_dust', ['minecraft:gunpowder', 0.5]);
byProductMap.set('createmetallurgy:gold_dust', ['minecraft:quartz', 0.5]);
byProductMap.set('createmetallurgy:tungsten_dust', ['2x minecraft:gold_nugget', 0.5]);
byProductMap.set('createdelight:tin_dust', ['minecraft:glowstone_dust', 0.5]);
byProductMap.set('createdelight:silver_dust', ['vintageimprovements:sulfur_chunk', 0.5]);
byProductMap.set('createdelight:titanium_dust', ['createmetallurgy:iron_dust', 0.2]);
byProductMap.set('createdelightcore:tin_dust', ['minecraft:glowstone_dust', 0.5]);
byProductMap.set('createdelightcore:silver_dust', ['vintageimprovements:sulfur_chunk', 0.5]);
byProductMap.set('createdelightcore:titanium_dust', ['createmetallurgy:iron_dust', 0.2]);

/**
 * 粉尘生产线：加压、离心、振动、洗涤、粉碎、研磨。
 * @param {Internal.RecipesEventJS_} event
 * @param {InputItem_[]} metal // dirty_dust, dust, crushed_raw_ore, raw_ore, nugget
 */
function metal_production_line_5(event, metal) {
  let byProduct = byProductMap.get(metal[1]) || ['minecraft:redstone', 0.5];
  event.recipes.vintageimprovements
    .pressurizing(
      [Item.of(metal[0], 2), CreateItem.of(metal[0], 0.66)],
      [FluidIngredients('c:sulfuric_acid', 100), metal[3]]
    )
    .superheated()
    .id(`createdelight:pressurizing/${metal[0].split(':')[1]}`);
  const cent1 = centrifugation(
    event,
    [metal[1], CreateItem.of(metal[1], 0.25), CreateItem.of(byProduct[0], byProduct[1])],
    metal[0]
  );
  if (cent1) cent1.id(`createdelight:centrifugation/${metal[0].split(':')[1]}`);
  const cent2 = centrifugation(
    event,
    [Item.of(metal[4], 12), CreateItem.of(metal[4], 0.25)],
    metal[2]
  );
  if (cent2) cent2.id(`createdelight:centrifugation/${metal[4].split(':')[1]}`);
  event.recipes.vintageimprovements
    .vibrating(Item.of(metal[4], 18), metal[2])
    .id(`createdelight:vibrating/${metal[4].split(':')[1]}`);
  event.recipes.create
    .splashing([Item.of(metal[4], 9), CreateItem.of(byProduct[0], byProduct[1])], metal[2])
    .id(`createdelight:splashing/${metal[2].split(':')[1]}`);
  event.recipes.create
    .splashing([metal[1], CreateItem.of(byProduct[0], byProduct[1])], metal[0])
    .id(`createdelight:splashing/${metal[0].split(':')[1]}`);
  if (event.findRecipeIds(`createmetallurgy:milling/${metal[3].split(':')[1]}`).isEmpty())
    event.recipes.create
      .crushing([metal[2], CreateItem.of('create:experience_nugget', 0.75)], metal[3])
      .id(`createdelight:crushing/${metal[3].split(':')[1]}`);
  if (event.findRecipeIds(`createmetallurgy:milling/${metal[2].split(':')[1]}`).isEmpty())
    event.recipes.create
      .milling([metal[0], CreateItem.of(metal[0], 0.25)], metal[2])
      .id(`createdelight:milling/${metal[2].split(':')[1]}`);
}

/**
 * @param {Internal.RecipesEventJS_} event
 * @param {InputItem_[]} metal // block, ingot, fluid
 * @param {String} heat
 * @param {number} time
 */
function metal_production_line_7(event, metal, heat, time) {
  let bulk = event.recipes.createmetallurgy
    .bulk_melting(Fluid.of(`${metal[2]}`, 810), metal[0])
    .minHeatRequirement(6)
    .processingTime(100);
  if (heat == 'superheated') bulk.minHeatRequirement(9);
  bulk.id(`createdelight:bulk_melting/${metal[0].split(':')[1]}`);

  event.recipes.createmetallurgy
    .melting(Fluid.of(`${metal[2]}`, 90), metal[1])
    .heatRequirement(heat)
    .processingTime(0.5 * time)
    .id(`createdelight:melting/${metal[1].split(':')[1]}`);
  event.recipes.createmetallurgy
    .casting_in_basin(metal[0], Fluid.of(`${metal[2]}`, 810))
    .processingTime(2 * time)
    .id(`createdelight:casting_in_basin/${metal[0].split(':')[1]}`);
  event.recipes.createmetallurgy
    .casting_in_table(metal[1], [
      Fluid.of(`${metal[2]}`, 90),
      'createmetallurgy:graphite_ingot_mold',
    ])
    .processingTime(time)
    .id(`createdelight:casting_in_table/${metal[1].split(':')[1]}`);
}

/**
 * @param {Internal.RecipesEventJS_} e
 * @param {OutputItem_ | Internal.OutputFluid_ | (OutputItem_ | Internal.OutputFluid_)[]} results
 * @param {Special.EntityType} entity
 * @param {number} damage
 * @param {InputItem_ | Internal.InputFluid_ | (InputItem_ | Internal.InputFluid_)[]} [ingredient]
 * @param {number} [maxHeatRequirement]
 * @param {number} [minHeatRequirement]
 */
function entity_melting(
  e,
  results,
  entity,
  damage,
  ingredient,
  maxHeatRequirement,
  minHeatRequirement
) {
  let ingr = ingredient == null ? [] : Array.isArray(ingredient) ? ingredient : [ingredient];
  let res = Array.isArray(results) ? results : [results];
  return e.recipes.createmetallurgy.entity_melting(
    { type: entity, damage: damage },
    ingr,
    res,
    maxHeatRequirement || 50,
    minHeatRequirement || 9
  );
}
