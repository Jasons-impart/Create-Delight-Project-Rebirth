EntityEvents.spawned((e) => {
  if (!e.entity.isMonster()) return;
  let typeList = ['minecraft', 'quark'];
  let dimList = [
    'createdelightcore:magnetic_caves_dimension',
    'createdelightcore:primordial_caves_dimension',
    'createdelightcore:toxic_caves_dimension',
    'createdelightcore:candy_cavity_dimension',
  ];
  typeList.forEach((type) => {
    dimList.forEach((dim) => {
      if (e.entity.type.toString().startsWith(type) && e.level.dimension == dim) e.cancel();
    });
  });
});
