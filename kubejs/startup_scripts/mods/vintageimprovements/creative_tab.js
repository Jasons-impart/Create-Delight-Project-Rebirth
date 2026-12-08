StartupEvents.modifyCreativeTab('vintageimprovements:vintage_improvement_tab', (e) => {
  global.cdTabRemove(e, [
    'vintageimprovements:belt_grinder',
    'vintageimprovements:grinder_belt',
    'vintageimprovements:sulfur',
    'vintageimprovements:sulfur_block',
  ]);
});
