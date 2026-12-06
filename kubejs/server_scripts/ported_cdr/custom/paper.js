ServerEvents.tags('item', (e) => {
  e.add('c:papers_raw_material', [
    'farmersdelight:tree_bark',
    'farmersdelight:straw',
    'createdieselgenerators:wood_chip',
  ]);
});
ServerEvents.recipes((e) => {
  //竹子制作纸张
  e.replaceInput({ id: 'minecraft:paper' }, 'minecraft:sugar_cane', 'minecraft:bamboo');
  //待发酵的纸浆
  e.recipes.create
    .mixing(Fluid.of('createdelightcore:unfermented_paper_pulp', 1000), [
      'minecraft:bamboo',
      Fluid.of('minecraft:water', 1000),
    ])
    .heated()
    .id('createdelightcore:mixing/unfermented_paper_pulp');
  e.recipes.create
    .mixing(Fluid.of('createdelightcore:unfermented_paper_pulp', 500), [
      '#c:papers_raw_material',
      Fluid.of('minecraft:water', 500),
    ])
    .id('createdelightcore:mixing/unfermented_paper_pulp/papers_raw_material');
  //纸浆
  fermenting(
    e,
    Fluid.of('createdelightcore:paper_pulp', 1000),
    Fluid.of('createdelightcore:unfermented_paper_pulp', 1000),
    200
  );
  // e.custom({
  //     "type": "createdieselgenerators:basin_fermenting",
  //     "ingredients": [
  //       {
  //         "fluid": "createdelightcore:unfermented_paper_pulp",
  //         "amount": 1000
  //       }
  //     ],
  //     "processingTime": 200,
  //     "results": [
  //       {
  //         "fluid": "createdelightcore:paper_pulp",
  //         "amount": 1000
  //       }
  //     ]
  //   })
  //     .id("createdelightcore:turning/paper_pulp")
  //未完成的纸
  e.recipes.vintageimprovements
    .vacuumizing(
      ['createdelightcore:incomplete_paper', Fluid.of('minecraft:water', 50)],
      Fluid.of('createdelightcore:paper_pulp', 50)
    )
    .secondaryFluidOutput(0)
    .heated()
    .id('createdelightcore:vacuumizing/incomplete_paper');
  //纸
  e.recipes.create
    .pressing('minecraft:paper', 'createdelightcore:incomplete_paper')
    .id('createdelightcore:pressing/paper');
});
