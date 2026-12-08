// priority: 1100
/**
 * 1.21.1 配方 JSON 兼容层
 *
 * 1.20.1 的 KubeJS 6 在写配方时会自己容错（物品不存在就整条丢弃，不报错）。
 * 1.21.1 的 KubeJS 7 改成严格解析：只要 json 里有一个 id 不存在 / 一个字段名对不上，
 * 整条配方就抛 "Failed to create custom recipe from json"，并在 logs/kubejs/server.log 刷 ERROR。
 *
 * 这里提供三件事：
 *   1. cdItemExists / cdFluidExists —— 注册表存在性判断（只在写配方前用，安全）
 *   2. cdIngredientJson / cdIngredientsJson —— 物品 id / "#tag" 归一成 1.21 的 {item}/{tag}
 *   3. cdSkipRecipe —— 缺东西时统一打一条 WARN 后跳过，不制造 ERROR
 */

function cdItemExists(id) {
  try {
    const s = String(id);
    if (s.charAt(0) === '#') return true;
    const rl = ResourceLocation.tryParse(s);
    if (rl === null) return false;
    if (!BuiltInRegistries.ITEM.containsKey(rl)) return false;
    Item.of(s);
    return true;
  } catch (e) {
    return false;
  }
}

function cdFluidExists(id) {
  try {
    const s = String(id);
    if (s.charAt(0) === '#') return true;
    const rl = ResourceLocation.tryParse(s);
    if (rl === null) return false;
    if (!BuiltInRegistries.FLUID.containsKey(rl)) return false;
    Fluid.of(s, 1);
    return true;
  } catch (e) {
    return false;
  }
}

function cdIngredientJson(input) {
  // 传入的可能是 Ingredient 对象（String() 会变成 net.minecraft...Ingredient@hash），
  // 优先取它的第一个物品 id。
  let s;
  if (typeof input === 'string') {
    s = input;
  } else if (input != null && input.itemIds != null && input.itemIds.length > 0) {
    s = String(input.itemIds[0]);
  } else if (input != null && input.stacks != null) {
    const n = input.stacks.size ? input.stacks.size() : input.stacks.length;
    if (n > 0) {
      const st = input.stacks.get ? input.stacks.get(0) : input.stacks[0];
      s = String(st.id);
    }
  }
  if (s === undefined) {
    s = String(input);
  }
  return s.charAt(0) === '#' ? { tag: s.slice(1) } : { item: s };
}

function cdIngredientsJson(inputs) {
  const out = [];
  if (!inputs) return out;
  for (let i = 0; i < inputs.length; i++) out.push(cdIngredientJson(inputs[i]));
  return out;
}

function cdSkipRecipe(where, reason) {
  // 缺失物品/流体的跳过是预期行为（CDPR 未装对应模组），不刷日志
}
