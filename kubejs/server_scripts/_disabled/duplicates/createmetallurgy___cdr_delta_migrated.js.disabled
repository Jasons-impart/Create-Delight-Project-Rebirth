// priority: 900
// 由 CDR main 自动提取的增量（Create Metallurgy）。每条配方都做存在性守卫，缺物品时静默跳过。
ServerEvents.recipes((event) => {
  const e = event;
  const run = (ids, fn) => {
    if (!ids.every((id) => !id.includes(':') || global.cdrHasItem(id))) return;
    try {
      fn();
    } catch (err) {
      console.warn('[CDR增量跳过] ' + err);
    }
  };







  run(
    [
      'createdelightcore:steel_sheet',
      'createmetallurgy:molten_steel',
      'createmetallurgy:graphite_plate_mold',
    ],
    () => {
      e.recipes.createmetallurgy
        .casting_in_table(
          'createdelightcore:steel_sheet',
          [Fluid.of('createmetallurgy:molten_steel', 90), 'createmetallurgy:graphite_plate_mold'],
          100,
          false
        )
        .id('createdelightcore:casting_in_table/steel/plate');
    }
  );

  run(
    [
      'createmetallurgy:incomplete_industrial_crucible',
      'createadditionallogistics:multi_fluid_tank',
      'createadditionallogistics:horizontal_multi_fluid_tank',
      'createmetallurgy:industrial_crucible',
      'createmetallurgy:refractory_mortar',
    ],
    () => {
      {
        let iner = 'createmetallurgy:incomplete_industrial_crucible';
        let tank = Ingredient.of([
          'createadditionallogistics:multi_fluid_tank',
          'createadditionallogistics:horizontal_multi_fluid_tank',
        ]);

        e.recipes.create
          .sequenced_assembly('createmetallurgy:industrial_crucible', tank, [
            cd_step_pressing(iner, iner),
            cd_step_deploying(iner, iner, 'createmetallurgy:refractory_mortar'),
            cd_step_deploying(iner, iner, '#c:plates/obdurium'),
            e.recipes.createmetallurgy.grinding(iner, iner),
          ])
          .loops(1)
          .transitionalItem('createmetallurgy:incomplete_industrial_crucible')
          .id('createdelightcore:sequenced_assembly/industrial_crucible');
      }
    }
  );
});
