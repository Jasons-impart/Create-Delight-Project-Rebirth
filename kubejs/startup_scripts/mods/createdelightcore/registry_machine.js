StartupEvents.registry('block', (event) => {
  const MODID = 'createdelightcore:';

  let machinery = [
    // "electrolyzer",
  ];
  machinery.forEach((name) => {
    global.cdSafeCreate(event, MODID + name, 'custommachinery').machine(MODID + name);
  });
});
