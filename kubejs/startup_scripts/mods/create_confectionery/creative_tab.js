StartupEvents.modifyCreativeTab('create_confectionery:create_confectionery_tab', (e) => {
  global.cdTabRemove(e, [
    'create_confectionery:crushed_cocoa',
    'create_confectionery:cocoa_powder',
    'create_confectionery:cocoa_butter',
    'create_confectionery:candy_cane_block',
  ]);
});
