/**
 * 煮茶 + 倾倒（1.21.1 适配版）
 *
 * farmersrespite 3.0.1 移除了 kettle_pouring，煮茶走 farmersrespite:brewing 的 custom json：
 *   { type, base:{fluid,count}, cookingtime, experience, ingredients[], result:{fluid,count} }
 * 倾倒统一走 brewinandchewin:keg_pouring（BrewinAndChewin 4.5.0，无 KubeJS 插件，必须 custom）：
 *   { type, fluid:{id,amount}, container:{id,count}, output:{id,count}, unit, strict, filling }
 * 字段名以两个 jar 自带配方内置 codec 为准，写错任一字段整条配方作废。
 *
 * @param { Internal.RecipesEventJS_ } event
 * @param { Internal.FluidStackJS_ } base 基础流体（煮制输入），如 "minecraft:water"
 * @param { InputItem_[] } inputs 配料，最多 2 个，支持物品 ID 或 "#tag" 标签写法
 * @param { Internal.FluidStackJS_ } fluid 煮出的流体，如 "createdelightcore:espresso_fluid"
 * @param { OutputItem_ } output 倾倒产出的瓶装物品，如 "youkaishomecoming:espresso"
 * @param { number } amount 流体数量（mB），base/result 共用，default 1000
 * @param { number } time 煮制时间（tick），default 200
 * @param { number } exp 给予的经验，default 0.35
 */
function brewingAndPouring(event, base, inputs, fluid, output, amount, time, exp) {
  amount = amount || 1000;
  time = time || 200;
  exp = exp === undefined ? 0.35 : exp;

  const baseId = String(base);
  const fluidId = String(fluid);
  const outputId = String(output);
  const name = outputId.split(':')[1] + '_from_' + baseId.split(':')[1];

  if (!cdFluidExists(baseId) || !cdFluidExists(fluidId) || !cdItemExists(outputId)) {
    cdSkipRecipe('brewing/' + name, 'missing fluid or item');
    return;
  }

  const ingredients = cdIngredientsJson(inputs);
  for (let i = 0; i < ingredients.length; i++) {
    const item = String(inputs[i]);
    if (item.charAt(0) !== '#' && !cdItemExists(item)) {
      cdSkipRecipe('brewing/' + name, 'missing ingredient ' + item);
      return;
    }
  }

  event
    .custom({
      type: 'farmersrespite:brewing',
      base: { fluid: baseId, count: amount },
      cookingtime: Math.round(time),
      experience: exp,
      ingredients: ingredients,
      result: { fluid: fluidId, count: amount },
    })
    .id(`createdelightcore:brewing/${name}`);

  event
    .custom({
      type: 'brewinandchewin:keg_pouring',
      fluid: { id: fluidId, amount: 250 },
      container: { id: 'minecraft:glass_bottle', count: 1 },
      output: { id: outputId, count: 1 },
      unit: 'millibuckets',
      strict: false,
      filling: true,
    })
    .id(`createdelightcore:pouring/${name}`);
}

/**
 * 倾倒：流体 → 瓶装物品（keg_pouring）
 * @param {Internal.RecipesEventJS_} event
 * @param {InputItem_} input 倾倒产出的瓶装物品，如 "vinery:apple_juice"
 * @param {Internal.FluidStackJS_} fluid 倾倒的流体，如 "createdelightcore:apple_juice"
 * @param {InputItem_} [container] 空容器，默认 "minecraft:glass_bottle"
 * @param {number} [amount] 每次倾倒的流体数量（mB），default 250
 */
function pouring(event, input, fluid, container, amount) {
  const inputId = String(input);
  const fluidId = String(fluid);
  const containerId = String(container || 'minecraft:glass_bottle');
  const amt = amount || 250;
  const name = inputId.split(':')[1];

  if (!cdItemExists(inputId) || !cdFluidExists(fluidId) || !cdItemExists(containerId)) {
    cdSkipRecipe('pouring/' + name, 'missing fluid or item');
    return;
  }

  event
    .custom({
      type: 'brewinandchewin:keg_pouring',
      fluid: { id: fluidId, amount: amt },
      container: { id: containerId, count: 1 },
      output: { id: inputId, count: 1 },
      unit: 'millibuckets',
      strict: false,
      filling: true,
    })
    .id(`createdelightcore:pouring/${name}`);
}
