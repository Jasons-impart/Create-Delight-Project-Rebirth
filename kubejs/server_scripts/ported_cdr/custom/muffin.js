let muffin_list = [
  'seasonals:red_velvet_cupcake',
  'seasonals:mixed_berry_muffin',
  'seasonals:chocolate_pumpkin_muffin',
  'fruitsdelight:blueberry_muffin',
  'fruitsdelight:cranberry_muffin',
  'dungeonsdelight:monster_muffin',
];
muffin_list.forEach((muffin) => {
  ItemEvents.foodEaten(muffin, (e) => {
    e.server.scheduleInTicks(1, (func) => {
      if (!e.player.isCreative()) {
        if (!e.player.getInventory().add('bakeries:paper_cup')) {
          e.player.drop('bakeries:paper_cup', false);
        }
      }
    });
  });
  ServerEvents.recipes((e) => {
    baking(e, `createdelightcore:unbaked_${muffin.split(':')[1]}`, muffin, 1, 'food', 100);
  });
});
ServerEvents.tags('item', (e) => {
  e.add('c:unbaked_muffin', ['bakeries:paper_cup_cake_paste']);
  e.add('c:muffin', [
    'seasonals:red_velvet_cupcake',
    'seasonals:mixed_berry_muffin',
    'seasonals:chocolate_pumpkin_muffin',
    'fruitsdelight:blueberry_muffin',
    'fruitsdelight:cranberry_muffin',
    'dungeonsdelight:monster_muffin',
    'bakeries:cup_cake',
  ]);
});
ServerEvents.recipes((e) => {
  remove_recipes_id(e, [
    'farmersdelight:cooking/blueberry_muffin',
    'farmersdelight:cooking/cranberry_muffin',
    'seasonals:crafting/red_velvet_cupcake',
    'seasonals:crafting/chocolate_pumpkin_muffin',
    'seasonals:crafting/mixed_berry_muffin',
    'dungeonsdelight:monster_cooking/misc/monster_muffin',
  ]);
  cd_deploy('createdelightcore:unbaked_cranberry_muffin', [
      'bakeries:paper_cup_cake_paste',
      'fruitsdelight:cranberry',
    ])
    .id('createdelightcore:unbaked_cranberry_muffin');
  cd_deploy('createdelightcore:unbaked_blueberry_muffin', [
      'bakeries:paper_cup_cake_paste',
      'fruitsdelight:blueberry',
    ])
    .id('createdelightcore:unbaked_blueberry_muffin');
  e.recipes.create
    .filling('createdelightcore:unbaked_red_velvet_cupcake', [
      Fluid.of('createdelightcore:red_velvet_cake_batter', 250),
      'bakeries:paper_cup',
    ])
    .id('createdelightcore:filling/unbaked_red_velvet_cupcake');
  {
    let iner = 'bakeries:paper_cup_cake_paste';
    e.recipes.create
      .sequenced_assembly(
        'createdelightcore:unbaked_chocolate_pumpkin_muffin',
        'bakeries:paper_cup_cake_paste',
        [
          cd_step_deploying(iner, iner, Ingredient.of('#seasonals:pumpkin_puree')),
          cd_step_deploying(iner, iner, Ingredient.of('#c:bars/chocolate')),
        ]
      )
      .loops(1)
      .transitionalItem(iner)
      .id('createdelightcore:unbaked_chocolate_pumpkin_muffin');
  }
  {
    let iner = 'bakeries:paper_cup_cake_paste';
    e.recipes.create
      .sequenced_assembly(
        'createdelightcore:unbaked_mixed_berry_muffin',
        'bakeries:paper_cup_cake_paste',
        [
          cd_step_deploying(iner, iner, Ingredient.of('#alexscavesup:sweet_berries')),
          cd_step_deploying(iner, iner, 'minecraft:glow_berries'),
        ]
      )
      .loops(1)
      .transitionalItem(iner)
      .id('createdelightcore:unbaked_mixed_berry_muffin');
  }
  {
    let iner = 'bakeries:paper_cup_cake_paste';
    e.recipes.create
      .sequenced_assembly(
        'createdelightcore:unbaked_monster_muffin',
        'bakeries:paper_cup_cake_paste',
        [
          cd_step_deploying(iner, iner, 'dungeonsdelight:spider_extract'),
          cd_step_deploying(iner, iner, 'dungeonsdelight:rotbulb'),
        ]
      )
      .loops(1)
      .transitionalItem(iner)
      .id('createdelightcore:unbaked_monster_muffin');
  }
});
