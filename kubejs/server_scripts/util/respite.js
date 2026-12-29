// priority: 1000

/**
 * 将物品/流体标识转换为 farmersrespite 配方使用的安全路径片段。
 * Converts an item/fluid identifier into a safe recipe path segment.
 *
 * @param {unknown} value
 * @returns {string}
 */
function farmersRespiteIdPath(value) {
  return String(value)
    .replace(/^\d+x\s+/, '')
    .replace(/^#/, '')
    .replace(/[^a-zA-Z0-9_./-]/g, '_');
}

/**
 * 将输入转换为 Ingredient JSON 对象。
 * Converts an item/tag input into an Ingredient JSON object.
 *
 * @param {unknown} input
 * @returns {object}
 */
function farmersRespiteIngredientJson(input) {
  if (typeof input === 'string') {
    const id = input.replace(/^\d+x\s+/, '');
    if (id.startsWith('#')) {
      return { tag: id.substring(1) };
    }
    return { item: id };
  }
  if (input && typeof input === 'object') {
    if (input.item || input.tag || input.type) {
      return input;
    }
    if (typeof input.toJson === 'function') {
      return input.toJson();
    }
  }
  return { item: String(input).replace(/^\d+x\s+/, '') };
}

/**
 * 将输出/容器转换为 ItemStack JSON 对象（1.21.1 STRICT_CODEC: id + count）。
 * Converts an item output/container into a strict ItemStack JSON object.
 *
 * @param {unknown} value
 * @returns {object}
 */
function farmersRespiteStackJson(value) {
  if (typeof value === 'string') {
    const match = value.match(/^(\d+)x\s+(.+)$/);
    if (match) {
      return { id: match[2], count: Number(match[1]) | 0 };
    }
    return { id: value.replace(/^\d+x\s+/, ''), count: 1 };
  }
  if (value && typeof value === 'object') {
    if (typeof value.toJson === 'function') {
      return value.toJson();
    }
    if (typeof value.getItem === 'function') {
      return { id: String(value.getItem().getId()), count: value.getCount() };
    }
    if (value.id) {
      return { id: String(value.id), count: Number(value.count || 1) | 0 };
    }
  }
  return { id: String(value), count: 1 };
}

/**
 * 注册一条 3.0.1 farmersrespite:brewing 配方（base/result 为 {fluid, count}）。
 * Registers a 1.21.1 Farmer's Respite 3.0.1 brewing recipe.
 *
 * @param {unknown} event
 * @param {string} base
 * @param {unknown[]} inputs
 * @param {string} fluid
 * @param {number} amount
 * @param {number} time
 * @param {number} exp
 * @param {string=} idPath
 * @param {string=} group
 * @returns {unknown}
 */
function farmersRespiteBrewing(event, base, inputs, fluid, amount, time, exp, idPath, group) {
  const brewAmount = Number(amount || 1000) | 0;
  const brewTime = Number(time || 200) | 0;
  const experience = exp === undefined ? 0.35 : Number(exp);
  const path =
    idPath || `brewing/${farmersRespiteIdPath(fluid)}_from_${farmersRespiteIdPath(base)}`;
  const recipe = {
    type: 'farmersrespite:brewing',
    base: { fluid: String(base), count: brewAmount },
    ingredients: inputs.map((input) => farmersRespiteIngredientJson(input)),
    result: { fluid: String(fluid), count: brewAmount },
    cookingtime: brewTime,
    experience: experience,
  };

  if (group !== undefined && String(group).length > 0) {
    recipe.group = String(group);
  }

  return event.custom(recipe).id(`createdelightcore:farmersrespite/${path}`);
}

/**
 * 注册一条 3.0.1 farmersrespite:kettle_pouring 配方。
 * Registers a 1.21.1 Farmer's Respite 3.0.1 kettle pouring recipe.
 *
 * @param {unknown} event
 * @param {unknown} output
 * @param {string} fluid
 * @param {string} container
 * @param {number} amount
 * @param {string=} idPath
 * @returns {unknown}
 */
function farmersRespiteKettlePouring(event, output, fluid, container, amount, idPath) {
  const pourAmount = Number(amount || 250) | 0;
  const path =
    idPath || `pouring/${farmersRespiteIdPath(output)}_from_${farmersRespiteIdPath(fluid)}`;

  return event
    .custom({
      type: 'farmersrespite:kettle_pouring',
      container: farmersRespiteIngredientJson(container || 'minecraft:glass_bottle'),
      fluid: String(fluid).replace(/^#/, ''),
      amount: pourAmount,
      output: farmersRespiteStackJson(output),
    })
    .id(`createdelightcore:farmersrespite/${path}`);
}

/**
 * 注册 brewinandchewin:keg_pouring 配方（1.21.1 BrewinAndChewin 4.5.0 JSON）。
 * Registers a 1.21.1 BrewinAndChewin keg pouring recipe.
 *
 * @param {unknown} event
 * @param {unknown} output
 * @param {string} fluid
 * @param {string} container
 * @param {number} amount
 * @param {string=} idPath
 * @returns {unknown}
 */
function farmersRespiteKegPouring(event, output, fluid, container, amount, idPath) {
  const pourAmount = Number(amount || 250) | 0;
  const path =
    idPath || `keg_pouring/${farmersRespiteIdPath(output)}_from_${farmersRespiteIdPath(fluid)}`;

  const recipe = {
    type: 'brewinandchewin:keg_pouring',
    fluid: { id: String(fluid).replace(/^#/, ''), amount: pourAmount },
    output: farmersRespiteStackJson(output),
    unit: 'millibuckets',
  };
  if (container) {
    recipe.container = farmersRespiteStackJson(container);
  }

  return event.custom(recipe).id(`createdelightcore:farmersrespite/${path}`);
}

/**
 * 煮茶 + 倾倒：注册一条 brewing 煮制配方，并配套一条 kettle_pouring 倾倒配方（流体 → 瓶装物品）。
 * Ported from 1.20.1 util/respite.js; adapted to Farmer's Respite 3.0.1 codecs.
 *
 * @param {unknown} event
 * @param {string} base 基础流体（煮制输入），如 "minecraft:water"
 * @param {unknown[]} inputs 配料，最多 2 个，支持物品 ID 或 "#tag" 标签写法
 * @param {string} fluid 煮出的流体，如 "createdelightcore:espresso_fluid"
 * @param {unknown} output 倾倒产出的瓶装物品，如 "youkaishomecoming:espresso"
 * @param {number=} amount 流体数量（mB），base/result 共用，default 1000
 * @param {number=} time 煮制时间（tick），default 200
 * @param {number=} exp 给予的经验，default 0.35
 * @param {string=} group 可选的配方分组
 */
function brewingAndPouring(event, base, inputs, fluid, output, amount, time, exp, group) {
  const brewAmount = amount || 1000;
  const brewTime = time || 200;
  const experience = exp === undefined ? 0.35 : exp;
  const outputPath = farmersRespiteIdPath(output);
  const basePath = farmersRespiteIdPath(base);

  farmersRespiteBrewing(
    event,
    base,
    inputs,
    fluid,
    brewAmount,
    brewTime,
    experience,
    `brewing/${outputPath}_from_${basePath}`,
    group
  );

  farmersRespiteKettlePouring(
    event,
    output,
    fluid,
    'minecraft:glass_bottle',
    250,
    `pouring/${outputPath}_from_${basePath}`
  );
}

/**
 * 倾倒：注册 kettle_pouring（流体 → 瓶装物品）和 keg_pouring 灌注配方各一条。
 * Ported from 1.20.1 util/respite.js; adapted to 1.21.1 recipe JSON codecs.
 *
 * @param {unknown} event
 * @param {unknown} input 倾倒产出的瓶装物品，如 "vinery:apple_juice"
 * @param {string} fluid 倾倒的流体，如 "createdelightcore:apple_juice"
 * @param {string=} container 空容器，默认 "minecraft:glass_bottle"
 * @param {number=} amount 每次倾倒的流体数量（mB），default 250
 */
function pouring(event, input, fluid, container, amount) {
  const pourContainer = container || 'minecraft:glass_bottle';
  const pourAmount = amount || 250;
  const outputPath = farmersRespiteIdPath(input);

  farmersRespiteKettlePouring(
    event,
    input,
    fluid,
    pourContainer,
    pourAmount,
    `pouring/${outputPath}`
  );
  farmersRespiteKegPouring(
    event,
    input,
    fluid,
    pourContainer,
    pourAmount,
    `keg_pouring/${outputPath}`
  );
}
