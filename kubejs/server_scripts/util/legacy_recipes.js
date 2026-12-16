// priority: 500
//
// CDR（1.20.1 / Forge）main 分支脚本使用的公共配方助手，在 CDPR（1.21.1 / NeoForge）上的适配实现。
//
// 迁入 CDR 脚本前先确认这里已有对应函数：KubeJS 的函数是全局的，缺一个就会让整个脚本文件在
// /reload 时报错，而报错行只指向调用处，很容易被误判成"这条配方写错了"。
//
// 命名约定：
// - 与 CDPR 现有局部函数不冲突的，保持 CDR 原名，迁移时调用点无需改动。
// - 会撞名的加 cdr_ 前缀：CDPR 的 brewinandchewin / createdieselgenerators 脚本里各有一个
//   fermenting(path, ...)，签名不同；cutting 同理。迁入调用点时同步改名。
//
// 本文档未实现、CDR 侧仍在使用的助手：
// - brewingAndPouring、pouring：依赖 Farmer's Respite，本包未接入，煮茶已由妖怪归宅承接。
// - dumpling、wonton：依赖 Festival Delicacies，本包未接入。
// - dragonsPlus、metal_production_line_*、entity_melting：待按目标模组逐项核对后再补。
//
// 配方形状以 kubejs/data/<namespace>/kubejs/recipe_schema 里的 schema 为准，不以 CDR 的
// 1.20.1 写法为准；两边 schema 不一致的（如农夫乐事切割、酿造发酵）已按 1.21.1 重写。

/** 取物品 ID，兼容字符串、Item.of、带数量的堆叠写法。 */
function cdrStackId(value) {
  let id = String(value)
    .replace(/^\d+x\s+/, '')
    .trim();
  if (id.startsWith('#')) {
    return id;
  }

  return id.includes(':') ? id : `minecraft:${id}`;
}

/** 取数量，兼容 "3x id" 这类字符串写法。 */
function cdrStackCount(value) {
  const matched = String(value).match(/^(\d+)x\s+/);
  if (matched) {
    return parseInt(matched[1], 10);
  }

  if (value && typeof value.count === 'number') {
    return value.count;
  }

  return 1;
}

/** 取物品路径段，用于拼配方 ID。 */
function cdrPath(value) {
  return cdrStackId(value)
    .replace(/^#/, 'tag_')
    .split(':')
    .pop()
    .toLowerCase()
    .replace(/[^a-z0-9_./-]/g, '_');
}

/**
 * 构造流体 tag 输入，保留 CDR 的参数形态，底层用 CDPR 已有的实现。
 * @param {string} fluidTag
 * @param {number} [amount]
 * @param {object} [components]
 * @returns {object}
 */
function FluidIngredients(fluidTag, amount, components) {
  return fluid_tag_ingredient(fluidTag, amount, components);
}

/**
 * 按模组批量移除配方。
 * @param {object} event
 * @param {string[]} mods
 */
function remove_recipes_mod(event, mods) {
  mods.forEach((mod) => event.remove({ mod: mod }));
}

/**
 * 同时注册高炉冶炼与熔炉烧炼。
 * @param {object} event
 * @param {string} input
 * @param {string} output
 * @param {number} xp
 * @param {number} time 熔炉时间，高炉为其一半
 */
function blast_and_smelting(event, input, output, xp, time) {
  const outputPath = cdrPath(output);
  const inputPath = cdrPath(input);

  event
    .blasting(Item.of(output), input, xp, time)
    .id(`createdelightcore:blasting/${outputPath}_from_blasting_${inputPath}`);
  event
    .smelting(Item.of(output), input, xp, time * 2)
    .id(`createdelightcore:smelting/${outputPath}_from_melting_${inputPath}`);
}

/**
 * 注册物品与压缩方块之间的双向无序合成。
 * @param {object} event
 * @param {string} item
 * @param {string} storageBlock
 * @param {number} count 一个方块需要的物品数
 */
function package_item(event, item, storageBlock, count) {
  const itemPath = cdrPath(item);
  const blockPath = cdrPath(storageBlock);

  event.recipes.kubejs
    .shapeless(storageBlock, `${count}x ${item}`)
    .id(`createdelightcore:crafting/${blockPath}_from_${itemPath}`);
  event.recipes.kubejs
    .shapeless(`${count}x ${item}`, storageBlock)
    .id(`createdelightcore:crafting/${itemPath}_from_${blockPath}`);
}

/**
 * 砧板组合配方，两个输入时额外补一条 Create 部署，保持机械自动化可用。
 * @param {object} event
 * @param {string[]} inputs
 * @param {string} output
 * @param {number} count
 */
function combination(event, inputs, output, count) {
  const outputPath = cdrPath(output);
  const result = Item.of(output, count || 1);

  event.recipes.refurbished_furniture
    .cutting_board_combining(
      result,
      inputs.map((input) => Ingredient.of(input))
    )
    .id(`createdelightcore:refurbished_furniture/combining/${outputPath}`);

  if (inputs.length === 2) {
    cd_deploy(result, inputs).id(`createdelightcore:deploying/${outputPath}`);
  }
}

/**
 * 同时注册 refurbished 烤箱与 ratatouille 烘焙。
 * @param {object} event
 * @param {string} input
 * @param {string} output
 * @param {number} count
 * @param {string} category "misc" 或 "food"
 * @param {number} time 烤箱时间，ratatouille 用其 1/6
 */
function baking(event, input, output, count, category, time) {
  const outputPath = cdrPath(output);
  const inputPath = cdrPath(input);
  const amount = count || 1;

  event
    .custom({
      type: 'refurbished_furniture:oven_baking',
      category: category || 'misc',
      ingredient: { item: input },
      result: { count: amount, id: output },
      time: time || 1200,
    })
    .id(`createdelightcore:refurbished_furniture/baking/${outputPath}_from_${inputPath}`);

  event.recipes.ratatouille
    .baking(Item.of(output, amount), input)
    .processingTime(time || 200)
    .id(`createdelightcore:ratatouille/baking/${outputPath}`);
}

/**
 * 注册 refurbished 烤面包机配方。
 * @param {object} event
 * @param {string} input
 * @param {string} output
 * @param {string} category
 * @param {number} time
 */
function toasting(event, input, output, category, time) {
  event
    .custom({
      type: 'refurbished_furniture:toaster_heating',
      category: category || 'misc',
      ingredient: { item: input },
      result: { count: 1, id: output },
      time: time || 200,
    })
    .id(`createdelightcore:refurbished_furniture/toasting/${cdrPath(input)}_2_${cdrPath(output)}`);
}

/**
 * 冷冻：ratatouille 冷冻室与 Create Dragons Plus 鼓风冷冻各一条。
 * 这两个 builder 的父 schema 是 create:base/processing_unwrapped，未在包内声明 processing_time，
 * 因此不链式设时间，沿用模组默认；CDR 原本也只传 id。refurbished 冷冻机在本包没有 schema，暂不注册。
 * @param {object} event
 * @param {string} ingredients
 * @param {string|string[]} results
 */
function freezing(event, ingredients, results) {
  const resultPath = cdrPath(Array.isArray(results) ? results[0] : results);

  event.recipes.ratatouille
    .freezing(results, ingredients)
    .id(`createdelightcore:ratatouille/freezing/${resultPath}`);
  event.recipes.create_dragons_plus
    .freezing(results, ingredients)
    .id(`createdelightcore:create_dragons_plus/freezing/${resultPath}`);
}

/**
 * 农夫乐事切割。1.21.1 的 result 需要嵌套 item 对象，工具用 c:tools/knife 标签。
 * @param {object} event
 * @param {string} input
 * @param {Array|string} outputs 支持字符串、Item.of、带概率的产物
 */
function cdr_cutting(event, input, outputs) {
  const list = Array.isArray(outputs) ? outputs : [outputs];
  const result = list.map((output) => {
    let chance = 1;

    if (output && typeof output.getChance === 'function') {
      chance = Number(output.getChance());
    } else if (output && typeof output.chance === 'number') {
      chance = output.chance;
    }

    const entry = {
      item: { id: cdrStackId(output), count: cdrStackCount(output) },
    };
    if (chance < 1) {
      entry.chance = chance;
    }

    return entry;
  });

  event
    .custom({
      type: 'farmersdelight:cutting',
      ingredients: [{ item: input }],
      tool: { tag: 'c:tools/knife' },
      result: result,
    })
    .id(`createdelightcore:cutting/${cdrPath(input)}`);
}

/**
 * 脱粒：ratatouille 脱粒机，并补一条切割。输出约定为 [主产物, 增产产物, 副产物]。
 * @param {object} event
 * @param {string} input
 * @param {Array} outputs
 * @param {number} time
 */
function threshing(event, input, outputs, time) {
  event.recipes.ratatouille
    .threshing(outputs, input)
    .processingTime(time || 200)
    .id(`createdelightcore:ratatouille/threshing/${cdrPath(input)}`);

  cdr_cutting(event, input, [outputs[0], outputs[2]].filter(Boolean));
}

/**
 * 发酵：柴油发电机组的盆式与批量发酵各一条。与 CDPR 现有的 fermenting 局部函数重名，故加前缀。
 *
 * 1.21.1 的 create:base/processing 把 heat_requirement 设为 excluded，只暴露 heated() 与
 * superheated()，没有 heatRequirement() 这个方法，因此这里按传入值分派。
 * @param {object} event
 * @param {Array} results
 * @param {Array} inputs
 * @param {number|string} processingTime 处理时间；也兼容把热量要求写在这个位置
 * @param {string|number} heatRequirement "heated" / "superheated"；也兼容把时间写在这个位置
 */
function cdr_fermenting(event, results, inputs, processingTime, heatRequirement) {
  const resultPath = cdrPath(Array.isArray(results) ? results[0] : results);
  let time = 100;
  let heat = null;

  [processingTime, heatRequirement].forEach((arg) => {
    if (typeof arg === 'number') {
      time = arg;
    } else if (typeof arg === 'string') {
      heat = arg;
    }
  });

  const basin = event.recipes.createdieselgenerators
    .basin_fermenting(results, inputs)
    .processingTime(time)
    .id(`createdelightcore:basin_fermenting/${resultPath}`);
  const bulk = event.recipes.createdieselgenerators
    .bulk_fermenting(results, inputs)
    .processingTime(time * 0.5)
    .id(`createdelightcore:bulk_fermenting/${resultPath}`);

  [basin, bulk].forEach((recipe) => {
    if (heat === 'superheated') {
      recipe.superheated();
    } else if (heat === 'heated') {
      recipe.heated();
    }
  });
}

/**
 * 蛋糕装饰：在蛋糕上部署指定物品。
 * @param {object} event
 * @param {string} input
 * @param {string} output
 */
function make_cake(event, input, output) {
  if (String(input).charAt(0) !== '#' && Item.of(input).isEmpty()) return;
  event
    .custom({
      type: 'create:deploying',
      ingredients: [cd_item_in('minecraft:cake'), cd_item_in(input)],
      results: [cd_item_out(output)],
    })
    .id(`createdelightcore:deploying/${cdrPath(output)}`);
}

/**
 * Create Dragons Plus 的配方入口，CDR 里是 util 层的一个薄封装。
 * @param {object} event
 */
function dragonsPlus(event) {
  return event.recipes.create_dragons_plus;
}

function cd_any_out(x) {
  if (x && typeof x.getFluid === 'function') {
    try {
      return { id: String(x.getFluid()), amount: x.getAmount() };
    } catch (e) {}
  }
  // Create 的 ProcessingOutput / ItemStack：1.21 里只能通过 getStack() 取，
  // 直接 String() 会得到 com.simibubi...ProcessingOutput@hash 这种垃圾 id。
  try {
    var st = null;
    if (x && typeof x.getStack === 'function') st = x.getStack();
    else if (x && typeof x.getId === 'function' && typeof x.getCount === 'function') st = x;
    if (st) {
      var out = { item: String(st.id), count: st.count || 1 };
      if (typeof x.getChance === 'function') out.chance = x.getChance();
      return out;
    }
  } catch (e) {}
  const sAnyOutV = String(x);
  const mAnyOutV = sAnyOutV.match(/^(\d+)\s*x?\s+(.+)$/);
  if (mAnyOutV) {
    return { item: mAnyOutV[2], count: parseInt(mAnyOutV[1], 10) };
  }
  return { item: sAnyOutV, count: 1 };
}
function cd_any_in(x) {
  if (x && typeof x.getFluid === 'function') {
    try {
      return { type: 'neoforge:single', fluid: String(x.getFluid()), amount: x.getAmount() };
    } catch (e) {}
  }
  const sAnyInV = String(x);
  if (sAnyInV.charAt(0) === '#') return { tag: sAnyInV.slice(1) };
  return { item: sAnyInV.replace(/^\d+x\s+/, '') };
}
/**
 * 离心：1.21 只保留 vintageimprovements 侧配方（CDR 的 createdelight.big_centrifugation
 * 是 MBD2 机器配方，1.21 由 createdelightcore 的 mbd2 snbt 提供）。
 * 直接写 JSON：构建器不接受 NativeArray，且 '4x #tag' / FluidStack 混排会解析失败。
 */
function centrifugation(e, results, ingredients, processingTime, minimalRPM) {
  var res = [];
  var input = results instanceof Array ? results : [results];
  for (var i = 0; i < input.length; i++) {
    var one = cd_any_out(input[i]);
    // 输出不能是标签（'4x #c:xxx'），跳过这类非法产物
    if (one && one.id && String(one.id).charAt(0) !== '#') res.push(one);
  }
  const ings = (ingredients instanceof Array ? ingredients : [ingredients]).map(cd_any_in);
  // results 为空时整条配方非法（Invalid component results），直接不注册
  if (res.length === 0) return null;
  return e.custom({
    type: 'vintageimprovements:centrifugation',
    ingredients: ings,
    results: res,
    processingTime: processingTime || 100,
  });
}
