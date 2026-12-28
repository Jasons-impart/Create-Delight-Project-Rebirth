if (global.hasMod('oneenoughvalue')) {
  OEVEvents.addItemValue((event) => {
    let valueManager = event.getValueManager();
    // 清空OEV自带的基础价值表
    valueManager.baseValueMap.clear();

    if (!global.FoodIngredientValueDict) {
      return;
    }

    global.FoodIngredientValueDict.forEach((value, ingredientKey) => {
      let key = String(ingredientKey);
      if (key.startsWith('#')) {
        event.addBaseItemValue(Ingredient.of(key), value);
        return;
      }

      if (!global.itemExists(key)) {
        return;
      }
      event.addBaseItemValue(Ingredient.of(key), value);
    });

    // 通过匹配nbt增加额外价值，如tacz的枪械。
    // event.addExtraItemValue('{GunId:"tacz:m700"}', 500000);
  });
}
