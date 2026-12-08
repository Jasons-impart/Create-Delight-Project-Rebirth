ServerEvents.recipes((e) => {
  remove_recipes_id(e, [
    'netherexp:wither_bone_block',
    'netherexp:glowcheese',
    'netherexp:nether_pizza',
    'netherexp:roasted_bone',
    'netherexp:stonecutting/from_pale_soul_slate/indented',
  ]);
  const { create, kubejs, farmersdelight } = e.recipes;
  e.replaceInput(
    {
      not: [
        { id: 'tetracelium:cutting/ham' },
        { id: 'farmersdelight:cutting/ham' },
        { id: 'farmersdelight:smoked_ham' },
      ],
    },
    'farmersdelight:ham',
    '#c:ham'
  );
  e.replaceInput(
    {
      not: [{ id: 'tetracelium:cutting/smoked_ham' }, { id: 'farmersdelight:cutting/smoked_ham' }],
    },
    'farmersdelight:smoked_ham',
    '#c:cooked_ham'
  );

  cutting(e, 'netherexp:hogham', ['2x mynethersdelight:hoglin_loin', 'minecraft:bone']);
  cutting(e, 'netherexp:cooked_hogham', ['2x mynethersdelight:cooked_loin', 'minecraft:bone']);
  create
    .crushing(
      ['3x netherexp:banshee_powder', CreateItem.of('3x netherexp:banshee_powder', 0.5)],
      'netherexp:banshee_rod'
    )
    .id('createdelightcore:crushing/banshee_rod');
  kubejs
    .shapeless('netherexp:wither_bone_block', '9x iceandfire:wither_shard')
    .id('createdelightcore:wither_bone_block');
  kubejs
    .shapeless('9x iceandfire:wither_shard', 'netherexp:wither_bone_block')
    .id('createdelightcore:compat/wither_shard');
  create
    .mixing(Fluid.of('create_bic_bit:curdled_milk', 1000), [
      '2x #netherexp:glowspores',
      Fluid.of('minecraft:milk', 1000),
    ])
    .id('createdelightcore:compat/curdled_milk');

  farmersdelight
    .cooking(
      'meals',
      ['netherexp:cerebrage', 'warped_fungus', '#netherexp:cooked_hogham'],
      'netherexp:roasted_bone',
      5.0,
      200,
      'minecraft:bone'
    )
    .id('createdelightcore:cooking/roasted_bone');

  create
    .compacting(Fluid.of('netherexp:ectoplasm', 200), 'netherexp:wraithing_flesh')
    .id('createdelightcore:compating/wraithing_flesh');
  centrifugation(
    e,
    ['minecraft:rotten_flesh', Fluid.of('netherexp:ectoplasm', 100)],
    'netherexp:wraithing_flesh'
  ).id('createdelightcore:centrifugation/wraithing_flesh');
  centrifugation(
    e,
    ['minecraft:pumpkin', Fluid.of('netherexp:ectoplasm', 500)],
    'netherexp:sorrowsquash'
  ).id('createdelightcore:centrifugation/sorrowsquash');
});
