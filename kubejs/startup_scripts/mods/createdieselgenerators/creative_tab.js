StartupEvents.modifyCreativeTab('createdieselgenerators:cdg_creative_tab', (e) => {
  global.cdTabRemove(e, [
    Item.of('createdieselgenerators:mold'),
    Item.of('createdieselgenerators:mold'),
    Item.of('createdieselgenerators:mold'),
    Item.of('createdieselgenerators:mold'),
    'createdieselgenerators:burner',
    'createdieselgenerators:wire_cutters',
    'createdieselgenerators:hammer',
    'createdieselgenerators:chemical_turret',
    'createdieselgenerators:chemical_sprayer',
    'createdieselgenerators:chemical_sprayer_lighter',
  ]);
});
