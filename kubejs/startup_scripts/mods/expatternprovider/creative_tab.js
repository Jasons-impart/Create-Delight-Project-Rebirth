// priority: 800
// 由 CDR 创造标签移植
try {
  StartupEvents.modifyCreativeTab('extendedae:tab_main', (e) => {
    const add = (arr) =>
      global.cdTabAdd(
        e,
        arr.filter((i) => global.itemStackExists(i))
      );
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
    Inf_Fluid.forEach((f) => {
      add(Item.of('extendedae:infinity_cell'));
    });
    global.cdTabRemove(e, [
      'extendedae:assembler_matrix_frame',
      'extendedae:assembler_matrix_wall',
      'extendedae:assembler_matrix_pattern',
      'extendedae:assembler_matrix_crafter',
      'extendedae:assembler_matrix_speed',
      'extendedae:assembler_matrix_glass',
    ]);
  });
} catch (err) {
  console.warn('[创造标签跳过] ' + err);
}
