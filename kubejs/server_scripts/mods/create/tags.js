if (global.hasMod('create')) {
  ServerEvents.tags('item', (event) => {
    event.add(
      'create:blaze_burner_fuel/special',
      ['mynethersdelight:magma_cake_slice', 'mynethersdelight:hot_cream_cone'].filter((id) =>
        global.itemExists(id)
      )
    );
    event.add('create:cogwheel', ['create:cogwheel', 'create:large_cogwheel']);
    const vaults = [
      'create:item_vault',
      'create_connected:item_silo',
      'create_bs:wooden_item_vault',
      'create_bs:copper_item_vault',
      'create_bs:iron_item_vault',
      'create_bs:gold_item_vault',
      'create_bs:emerald_item_vault',
      'create_bs:crystal_item_vault',
      'create_bs:diamond_item_vault',
      'create_bs:obsidian_item_vault',
      'create_bs:netherite_item_vault',
    ].filter((id) => global.itemExists(id));
    if (vaults.length) {
      event.add('create_bs:vaults', vaults);
    }
  });

  ServerEvents.tags('fluid', (event) => {
    event.remove('create:bottomless/deny', ['/.*molten_.*/']);
    event.add(
      'create:bottomless/allow',
      [
        'ratatouille:cocoa_liquor',
        'createdelightcore:egg_yolk',
        'create:honey',
        'createdelightcore:vinegar',
        'netherexp:ectoplasm',
        'the_bumblezone:sugar_water_still',
        'minecraft:lava',
      ].filter((id) => global.fluidExists(id))
    );
    event.add('create:bottomless/allow', ['/.*molten_.*/']);
  });
}
