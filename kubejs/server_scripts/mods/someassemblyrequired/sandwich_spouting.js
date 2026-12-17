ServerEvents.recipes((e) => {
  // 1.21.1 的 someassemblyrequired:sandwich_spouting 序列化格式（读 jar 内 data 样例确认）：
  //   { type, fluid: { amount, fluid }, result: { id, count } }
  // 1.20 时代的 ingredient 字段在 1.21 会被当成物品解析，报
  //   "Unknown registry key ... minecraft:item: xxx" / "No key fluid"。
  function sandwich_spouting(fluid, amount, result) {
    var fluidId = String(fluid);
    var resultId = String(result).replace(/^\d+x\s+/, '');
    // 缺失流体/物品直接跳过，否则整条 recipe 解析失败
    if (typeof global.fluidExists === 'function' && !global.fluidExists(fluidId)) {
      // 缺失流体：静默跳过
      return;
    }
    if (typeof global.itemExists === 'function' && !global.itemExists(resultId)) {
      // 缺失物品：静默跳过（CDPR 未安装对应模组）
      return;
    }
    e.custom({
      type: 'someassemblyrequired:sandwich_spouting',
      fluid: { amount: Number(amount) | 0, fluid: fluidId },
      result: { id: resultId, count: 1 },
    }).id('someassemblyrequired:sandwich_spouting/' + resultId.replace(':', '/'));
  }

  // fruitsdelight 果酱 → 果冻，125mB
  var fruits = [
    'apple',
    'bayberry',
    'blueberry',
    'chorus',
    'cranberry',
    'durian',
    'fig',
    'glowberry',
    'hamimelon',
    'hawberry',
    'kiwi',
    'lemon',
    'lychee',
    'mango',
    'mangosteen',
    'melon',
    'orange',
    'peach',
    'pear',
    'persimmon',
    'pineapple',
    'sweetberry',
  ];
  fruits.forEach((fruit) => {
    sandwich_spouting('fruitsdelight:' + fruit + '_jam', 125, 'fruitsdelight:' + fruit + '_jelly');
  });

  sandwich_spouting(
    'createdelightcore:lush_confiture_jelly',
    125,
    'createdelightcore:lush_confiture_jelly_bottle'
  );
  sandwich_spouting('farmersdelight:tomato_sauce', 250, 'create_bic_bit:ketchup_bottle');
  sandwich_spouting('create_bic_bit:mayonnaise', 250, 'create_bic_bit:mayonnaise_bottle');
  sandwich_spouting(
    'the_bumblezone:royal_jelly_fluid_still',
    250,
    'the_bumblezone:royal_jelly_bottle'
  );
});
