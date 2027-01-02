StartupEvents.modifyCreativeTab('farmersrespite:main', (e) => {
  global.cdTabRemove(e, [
    'farmersrespite:wild_tea_bush',
    'farmersrespite:coffee',
    'farmersrespite:long_coffee',
    'farmersrespite:strong_coffee',
  ]);
});
