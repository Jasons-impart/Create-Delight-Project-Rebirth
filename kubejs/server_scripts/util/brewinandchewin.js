/**
 * BrewinAndChewin 4.5.0 / CreateDieselGenerators 1.3.11 的 1.21.1 配方写法
 *
 * 与 1.20.1 的差异（写错任一字段名整条配方作废，日志刷 ERROR）：
 *   brewinandchewin:fermenting
 *     1.20.1: basefluid{count,fluid} / result{count,fluid} / recipe_book_tab
 *     1.21.1: base_fluid{amount, ingredient{id|tag}, unit} / result{amount, id} / unit
 *             没有 recipe_book_tab，temperature 可选
 *   createdieselgenerators:basin_fermenting / bulk_fermenting
 *     1.20.1: processingTime / results[{fluid,amount}]
 *     1.21.1: processing_time / results[{id,amount}] 或 {item,count,chance}
 *             流体原料必须带 type:'fluid_stack'
 */

function brewinandchewin_fermenting_item_ingredient(input) {
  // 1.21 里 c:vegetables/beetroot、c:vegetables/potato 等标签没有被任何模组定义，
  // 直接写成 tag 会被序列化器判成空 ingredient，这里回退到原版物品。
  const fallback = {
    'c:vegetables/beetroot': 'minecraft:beetroot',
    'c:vegetables/potato': 'minecraft:potato',
    'c:vegetables/carrot': 'minecraft:carrot',
  };
  if (String(input).charAt(0) == '#') {
    const raw = String(input).slice(1);
    if (fallback[raw]) return { item: fallback[raw] };
    return { tag: raw };
  }
  return { item: String(input) };
}

function brewinandchewin_cdg_fermenting(
  event,
  base,
  inputs,
  fluid,
  output,
  time,
  amount,
  conditions
) {
  const recipeId = `${String(output).split(':')[1]}_from_${String(base).split(':')[1]}`;
  const ingredients = [
    {
      type: 'fluid_stack',
      fluid: String(base),
      amount: amount,
    },
  ];
  inputs.forEach((input) => ingredients.push(brewinandchewin_fermenting_item_ingredient(input)));

  const body = {
    ingredients: ingredients,
    processing_time: Math.round(time),
    results: [
      {
        id: String(fluid),
        amount: amount,
      },
    ],
  };
  if (conditions) body.conditions = conditions;

  event
    .custom(Object.assign({ type: 'createdieselgenerators:basin_fermenting' }, body))
    .id(`createdelightcore:basin_fermenting/${recipeId}`);
  event
    .custom(
      Object.assign({ type: 'createdieselgenerators:bulk_fermenting' }, body, {
        processing_time: Math.round(time * 0.5),
      })
    )
    .id(`createdelightcore:bulk_fermenting/${recipeId}`);
}

/**
 * 发酵（带 KubeJS 侧灌注）
 * @param { Internal.RecipesEventJS_ } event
 * @param { Internal.FluidStackJS_ } base
 * @param { InputItem_[] } inputs 最多输入为4个
 * @param { Internal.FluidStackJS_ } fluid
 * @param { OutputItem_ } container
 * @param { InputItem_ } [output] 瓶装产物
 * @param { number } [temperature] 默认为3
 * @param { number } [amount] 默认1000
 * @param { number } [time] 默认9600
 */
function frementing_2(event, base, inputs, fluid, output, container, temperature, time, amount) {
  temperature = temperature || 3;
  amount = amount || 1000;
  time = time || 9600;
  let ingrs = [];
  inputs.forEach((input) => {
    ingrs.push(brewinandchewin_fermenting_item_ingredient(input));
  });
  let frementing_receipe = {
    type: 'brewinandchewin:fermenting',
    base_fluid: {
      amount: amount,
      ingredient: { id: String(base) },
      unit: 'millibuckets',
    },
    fermentingtime: Math.round(time),
    experience: 1.0,
    ingredients: ingrs,
    result: {
      amount: amount,
      id: String(fluid),
    },
    temperature: temperature,
    unit: 'millibuckets',
  };
  event
    .custom(frementing_receipe)
    .id(`createdelightcore:fermenting/${output.split(':')[1]}_from_${String(base).split(':')[1]}`);
  brewinandchewin_cdg_fermenting(event, base, inputs, fluid, output, time, amount);
  // keg_pouring：BrewinAndChewin 4.5.0 没有 KubeJS 插件，必须走 custom json
  event
    .custom({
      type: 'brewinandchewin:keg_pouring',
      fluid: { id: String(fluid), amount: 250 },
      container: { id: String(container), count: 1 },
      output: { id: String(output), count: 1 },
      unit: 'millibuckets',
      strict: false,
      filling: true,
    })
    .id(`createdelightcore:pouring/${output.split(':')[1]}`);
}

/**
 * 发酵（不生成灌注）
 * @param { Internal.RecipesEventJS_ } event
 * @param { Internal.FluidStackJS_ } base
 * @param { InputItem_[] } inputs 最多输入为4个
 * @param { Internal.FluidStackJS_ } fluid
 * @param { OutputItem_ } output 瓶装产物
 * @param { number } [temperature] 默认为3
 * @param { number } [time] 默认9600
 * @param { number } [amount] 默认1000
 * @param { string } [recipeBookTab] 1.21 已无此字段，保留形参不写入
 * @param { number } [experience] 默认1.0
 * @param { object } [conditions]
 */
function frementing_3(
  event,
  base,
  inputs,
  fluid,
  output,
  temperature,
  time,
  amount,
  recipeBookTab,
  experience,
  conditions
) {
  temperature = temperature || 3;
  amount = amount || 1000;
  time = time || 9600;
  experience = experience || 1.0;
  let ingrs = [];
  inputs.forEach((input) => {
    ingrs.push(brewinandchewin_fermenting_item_ingredient(input));
  });
  let frementing_receipe = {
    type: 'brewinandchewin:fermenting',
    base_fluid: {
      amount: amount,
      ingredient: { id: String(base) },
      unit: 'millibuckets',
    },
    fermentingtime: Math.round(time),
    experience: experience,
    ingredients: ingrs,
    result: {
      amount: amount,
      id: String(fluid),
    },
    temperature: temperature,
    unit: 'millibuckets',
  };
  if (conditions) {
    frementing_receipe.conditions = conditions;
  }
  event
    .custom(frementing_receipe)
    .id(`createdelightcore:fermenting/${output.split(':')[1]}_from_${String(base).split(':')[1]}`);
  brewinandchewin_cdg_fermenting(event, base, inputs, fluid, output, time, amount, conditions);
}
