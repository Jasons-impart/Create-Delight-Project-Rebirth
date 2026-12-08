MBDMachineEvents.onRecipeWorking('createdelightcore:mortar', (e) => {
  let event = e.event;
  const { machine } = event;
  machine.recipeLogic.progress--;
});

// [CDPort 1.21] MBDMachineEvents.onRightClick 在本版本不存在，KubeJS 会记 Unknown event 错误，此段已停用

MBDRecipeTypeEvents.onTransferProxyRecipe('createdelightcore:mortar', (e) => {
  let event = e.event;
  const { recipeType, proxyTypeId, proxyType, proxyRecipeId, proxyRecipe } = event;

  // console.log(` : ${proxyRecipe}`)
  // console.log(`proxyTypeId: ${proxyTypeId}`)
  // make sure the recipe type is correct
  if (proxyTypeId.toString() === 'create:milling') {
    let input = proxyRecipe.getIngredients()[0]; // we assume the ingredients has and only has one item.
    /**@type {Internal.MillingRecipe} */
    let proxyMillingRecipe = proxyRecipe;
    // console.log(`proxyMillingRecipe: ${proxyMillingRecipe}`)
    /**@type {Internal.MBDRecipeSchema$MBDRecipeJS} */
    let recipe = recipeType.recipeBuilder(); // same as create recipe via kjs event
    recipe
      .duration(proxyMillingRecipe.processingDuration)
      .inputItems(input)
      .id(proxyRecipeId + '_mbd2');
    proxyMillingRecipe.rollableResults.forEach((output) => {
      recipe.chance(output.chance, (builder) => builder.outputItems(output.stack));
    });
    // If you want to skip this recipe
    // event.mbdRecipe = null;
    // set the result
    event.mbdRecipe = recipe.buildMBDRecipe();
  }
});
