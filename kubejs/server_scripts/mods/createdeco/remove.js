if (global.hasAllMods(['createdeco', 'create', 'createaddition', 'vintageimprovements'])) {
  ServerEvents.recipes((event) => {
    remove_recipes_id(event, [
      'create:industrial_iron_block_from_ingots_iron_stonecutting',
      'createdeco:pressing/andesite_sheet',
      'createdeco:pressing/zinc_sheet',
      'createdeco:netherite_ingot',
      'createdeco:industrial_iron_block',
      // ItemUnification rewrites createdeco coin outputs to createdelightcore
      // coins before KubeJS runs, so remove every coin recipe by explicit id.
      'createdeco:brass_coin',
      'createdeco:brass_coinstack',
      'createdeco:copper_coin',
      'createdeco:copper_coinstack',
      'createdeco:gold_coin',
      'createdeco:gold_coinstack',
      'createdeco:industrial_iron_coin',
      'createdeco:industrial_iron_coinstack',
      'createdeco:iron_coin',
      'createdeco:iron_coinstack',
      'createdeco:netherite_coin',
      'createdeco:netherite_coinstack',
      'createdeco:zinc_coin',
      'createdeco:zinc_coinstack',
      'createdeco:pressing/coins/brass_coin',
      'createdeco:pressing/coins/copper_coin',
      'createdeco:pressing/coins/gold_coin',
      'createdeco:pressing/coins/industrial_iron_coin',
      'createdeco:pressing/coins/iron_coin',
      'createdeco:pressing/coins/netherite_coin',
      'createdeco:pressing/coins/zinc_coin',
    ]);

    [
      'createdeco:industrial_iron_ingot',
      'createdeco:netherite_nugget',
      'createdeco:gold_coinstack',
      'createdeco:netherite_coinstack',
      'createdeco:brass_coinstack',
      'createdeco:iron_coinstack',
      'createdeco:copper_coinstack',
      'createdeco:industrial_iron_coinstack',
      'createdeco:zinc_coinstack',
    ].forEach((output) => {
      event.remove({ output: output });
    });

    event.replaceInput({}, '#createdeco:internal/plates/zinc_plates', 'createaddition:zinc_sheet');
    event.replaceInput(
      {},
      '#createdeco:internal/plates/andesite_plates',
      'vintageimprovements:andesite_sheet'
    );
    event.replaceInput(
      {},
      '#createdeco:internal/plates/netherite_plates',
      'vintageimprovements:netherite_sheet'
    );

    event.recipes.create
      .compacting('createdeco:industrial_iron_ingot', 'minecraft:iron_ingot')
      .heated()
      .id('createdelightcore:createdeco/compacting/industrial_iron_ingot');
  });
}
