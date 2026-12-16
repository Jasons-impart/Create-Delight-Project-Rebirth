/**
 *
 * @param { Internal.RecipesEventJS } event
 * @param { InputItem_[] } inputs
 * @param { OutputItem_ } output
 * @param { number } count
 */
function combination(event, inputs, output, count) {
  // 1.21 的 cutting_board_combining 要求 result 是 item_stack 对象；缺失物品直接跳过
  let outId = String(output).replace(/^\d+x\s+/, '');
  if (!cd_stack_ok(outId)) return;
  if (inputs.some((input) => !cd_ing_ok(input))) return;
  let recipe = {
    type: 'refurbished_furniture:cutting_board_combining',
    count: count || 1,
    ingredients: [],
    result: { id: outId, count: count || 1 },
  };
  inputs.forEach((input) => {
    recipe.ingredients.push(Ingredient.of(input));
  });
  event.custom(recipe).id(`refurbished_furniture:combining/${output.split(':')[1]}`);
  //增加机动兼容
  if (inputs.length == 2)
    cd_deploy(output, inputs)
      .id(`createdelightcore:deploying/${output.split(':')[1]}`);
  else if (inputs.length > 2) {
    let deploy_list = [];
    for (let index = 1; index < inputs.length; index++) {
      let ingr = inputs[index];
      deploy_list.push(cd_deploy(inputs[0], [inputs[0], ingr]));
    }
    let trans = Item.of(`createdelightcore:incomplete_${output.split(':')[1]}`);
    if (trans.isEmpty()) trans = inputs[0];
    event.recipes.create
      .sequenced_assembly(output, inputs[0], deploy_list)
      .loops(1)
      .transitionalItem(trans)
      .id(`createdelightcore:sequenced_assembly/${output.split(':')[1]}`);
  }
}

/**
 * @param { Internal.RecipesEventJS } event
 * @param { InputItem_ } input
 * @param { OutputItem_ } output
 * @param { number } count
 * @param { String } category // "misc", "food"
 * @param { number } time // defult 1200 ticks
 */
function baking(event, input, output, count, category, time) {
  // 1.21 侧物品改名/缺失时跳过，避免整条配方解析失败
  if (!cd_stack_ok(output) || !cd_ing_ok(input)) return;
  event
    .custom({
      type: 'refurbished_furniture:oven_baking',
      category: category,
      ingredient: { item: input },
      result: { count: count, id: output },
      time: time,
    })
    .id(`createdelightcore:baking/${output.split(':')[1]}_from_${input.split(':')[1]}`);
  event.recipes.ratatouille
    .baking(Item.of(output, count), input)
    .processingTime(time || 200)
    .id(`createdelightcore:baking/${output.split(':')[1]}`);
}

/**
 * @param { Internal.RecipesEventJS } event
 * @param { InputItem_ } input
 * @param { OutputItem_ } output
 * @param { String } category // "misc", "food"
 * @param { number } time
 */
function toasting(event, input, output, category, time) {
  event
    .custom({
      type: 'refurbished_furniture:toaster_heating',
      category: category,
      ingredient: { item: input },
      result: output,
      time: time,
    })
    .id(`createdelightcore:toasting/${input.split(':')[1]}_2_${output.split(':')[1]}`);
}
