/** @format */

ServerEvents.recipes((event) => {
  const { create, vintageimprovements, minecraft } = event.recipes;
  ['helmet', 'chestplate', 'leggings', 'boots'].forEach((a) => {
    vintageimprovements
      .pressurizing(
        [
          Item.of(`createdelightcore:air_${a}`, 1, {
            'minecraft:damage': 0,
            'minecraft:unbreakable': {},
          }),
        ],
        [
          `minecraft:leather_${a}`,
          'ae2:quantum_entangled_singularity',
          'ae2:quantum_entangled_singularity',
        ]
      )
      .superheated()
      .id(`createdelightcore:air_${a}`);
  });
});
