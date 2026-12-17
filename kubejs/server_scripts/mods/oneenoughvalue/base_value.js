OEVEvents.addItemValue((event) => {
  // 清空OEV自带的基础价值表
  event.getValueManager().baseValueMap.clear();
  global.FoodIngredientValueDict.forEach((value, Ingredient) => {
    try {
      if (!cd_stack_ok(Ingredient)) return;
      event.addBaseItemValue(Ingredient, value);
    } catch (err) {}
  });

  // 通过匹配nbt增加额外价值，如tacz的枪械。
  // event.addExtraItemValue('{GunId:"tacz:m700"}', 500000);
});
