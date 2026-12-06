ServerEvents.recipes((e) => {
  e.remove({ mod: 'create_bs' });
  const { kubejs } = e.recipes;
  kubejs.shaped('3x create_bs:wooden_item_vault', ['ABA', 'BCB', 'ABA'], {
    A: '#minecraft:logs',
    B: 'createdieselgenerators:wood_chip',
    C: 'minecraft:barrel',
  });
  kubejs
    .shaped('5x create_bs:copper_item_vault', ['ABA', 'BAB', 'ABA'], {
      A: 'create:item_vault',
      B: '#c:storage_blocks/copper',
    })
    .id('createdelightcore:crafting/copper_item_vault');

  kubejs
    .shaped('5x create_bs:iron_item_vault', ['ABA', 'BAB', 'ABA'], {
      A: 'create:item_vault',
      B: '#c:storage_blocks/iron',
    })
    .id('createdelightcore:crafting/iron_item_vault');
  kubejs
    .shaped('5x create_bs:iron_item_vault', ['ABA', 'CAC', 'ABA'], {
      A: 'create_bs:copper_item_vault',
      B: '#c:ingots/iron',
      C: '#c:storage_blocks/iron',
    })
    .id('createdelightcore:crafting/alt_iron_item_vault');

  kubejs
    .shaped('5x create_bs:gold_item_vault', ['ABA', 'BAB', 'ABA'], {
      A: 'create_bs:iron_item_vault',
      B: '#c:storage_blocks/gold',
    })
    .id('createdelightcore:crafting/gold_item_vault');
  kubejs
    .shaped('5x create_bs:gold_item_vault', ['ABA', 'CAC', 'ABA'], {
      A: 'create_bs:emerald_item_vault',
      B: '#c:ingots/gold',
      C: '#c:storage_blocks/gold',
    })
    .id('createdelightcore:crafting/alt_gold_item_vault');

  kubejs
    .shaped('5x create_bs:emerald_item_vault', ['ABA', 'BAB', 'ABA'], {
      A: 'create_bs:iron_item_vault',
      B: '#c:storage_blocks/emerald',
    })
    .id('createdelightcore:crafting/emerald_item_vault');

  kubejs
    .shaped('5x create_bs:crystal_item_vault', ['ABA', 'CAC', 'ABA'], {
      A: 'create_bs:gold_item_vault',
      B: '#c:glass',
      C: '#c:storage_blocks/diamond',
    })
    .id('createdelightcore:crafting/crystal_item_vault');

  kubejs
    .shaped('5x create_bs:diamond_item_vault', ['ABA', 'BAB', 'ABA'], {
      A: 'create_bs:gold_item_vault',
      B: '#c:storage_blocks/diamond',
    })
    .id('createdelightcore:crafting/diamond_item_vault');

  kubejs
    .shaped('5x create_bs:diamond_item_vault', ['ABA', 'BAB', 'ABA'], {
      A: 'create_bs:crystal_item_vault',
      B: 'minecraft:diamond',
    })
    .id('createdelightcore:crafting/alt_diamond_item_vault');

  kubejs
    .shaped('5x create_bs:obsidian_item_vault', ['ABA', 'BAB', 'ABA'], {
      A: 'create_bs:diamond_item_vault',
      B: '#c:obsidian',
    })
    .id('createdelightcore:crafting/obsidian_item_vault');

  kubejs
    .shaped('5x create_bs:netherite_item_vault', ['ABA', 'CAC', 'ABA'], {
      A: 'create_bs:diamond_item_vault',
      B: '#c:ingots/netherite',
      C: '#c:storage_blocks/gold',
    })
    .id('createdelightcore:crafting/netherite_item_vault');
});
