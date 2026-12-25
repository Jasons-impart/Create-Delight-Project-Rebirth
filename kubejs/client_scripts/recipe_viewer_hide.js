RecipeViewerEvents.removeEntries('item', (event) => {
  if (global.hasMod('art_of_forging')) {
    event.remove('createdelightcore:forged_steel_ingot');
  }
});
