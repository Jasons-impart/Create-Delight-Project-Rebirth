/** @format */

// 无限盘
const transitionalItem = 'createdelightcore:incomplete_infinity_cell';
const Inf_Fluid = [
  'minecraft:water',
  'minecraft:lava',
  'alexscavesup:acid',
  'alexscavesup:purple_soda',
  'vintageimprovements:sulfuric_acid',
  'ratatouille:cocoa_liquor',
  'createdelightcore:egg_yolk',
  'create:honey',
  'createdelightcore:vinegar',
  'createmetallurgy:molten_iron',
  'createmetallurgy:molten_gold',
  'createmetallurgy:molten_copper',
  'createmetallurgy:molten_zinc',
  'createmetallurgy:molten_brass',
  'createmetallurgy:molten_tungsten',
  'createmetallurgy:molten_steel',
  'createmetallurgy:molten_obdurium',
  'createmetallurgy:molten_netherite',
  'createmetallurgy:molten_silver',
  'createmetallurgy:molten_tin',
  'createmetallurgy:molten_electrum',
  'createmetallurgy:molten_bronze',
  'createmetallurgy:molten_void_steel',
  'createdelightcore:molten_andesite',
  'createdelightcore:molten_titanium',
  'createdelightcore:molten_martian_steel',
  'createdelightcore:molten_scarlet_neodymium',
  'createdelightcore:molten_azure_neodymium',
  'createdelightcore:molten_fire_steel',
  'createdelightcore:molten_ice_steel',
  'createdelightcore:molten_lightning_steel',
  'createdelightcore:molten_forged_steel',
  'netherexp:ectoplasm',
  'the_bumblezone:sugar_water_still',
];
ServerEvents.recipes((event) => {
  const { create } = event.recipes;
  // 当前 ExtendedAE 版本没有 extendedae:infinity_cell，整套配方跳过
  if (!global.itemExists('extendedae:infinity_cell')) return;
  Inf_Fluid.forEach((f) => {
    create
      .sequenced_assembly(
        Item.of('extendedae:infinity_cell', 1, `{record:{"#c":"ae2:f",id:"${f}"}}`),
        'ae2:cell_component_256k',
        create.filling(transitionalItem, [transitionalItem, Fluid.of(f, 1000)])
      )
      .loops(4096)
      .transitionalItem(transitionalItem)
      .id(`createdelightcore:infinity_cell_${f.replace(/[^a-zA-Z0-9_]/g, '_')}`);
  });
});
