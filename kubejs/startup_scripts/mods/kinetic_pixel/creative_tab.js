StartupEvents.modifyCreativeTab('kinetic_pixel:kineticpixel', (e) => {
  global.cdTabRemove(e, [
    'kinetic_pixel:firearmworktable',
    'kinetic_pixel:bambooshell',
    Item.of('kinetic_pixel:pressurepoweredfirearmblueprint'),
    Item.of('kinetic_pixel:heatpoweredfirearmblueprint'),
    Item.of('kinetic_pixel:laboratorialfirearmblueprint'),
    Item.of('kinetic_pixel:magicpoweredfirearmblueprint'),
    'kinetic_pixel:gascylinder',
    'kinetic_pixel:emptygascylinder',
    'kinetic_pixel:brasscompressionsheet',
    'kinetic_pixel:andesitealloycompressionsheet',
    'kinetic_pixel:specialsteelcompressionsheet',
    'kinetic_pixel:enderalloycompressionsheet',
    'kinetic_pixel:enderalloyingot',
    'kinetic_pixel:specialsteelingot',
    'kinetic_pixel:componenttemplate',
    'kinetic_pixel:nitropropellant',
    'kinetic_pixel:wastedbarrel',
  ]);
});
