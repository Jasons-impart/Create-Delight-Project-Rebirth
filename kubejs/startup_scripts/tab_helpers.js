// priority: 10000
// 创造标签页安全助手（1.21.1 适配）
//
// 两个坑：
// 1) KubeJS 传进来的列表是 Rhino 的 NativeArray，Array.isArray() 对它返回 false，要先摊平。
// 2) CreativeTabKubeEvent#add 的入参是 Java 数组 ItemStack[]，直接喂 [x]（NativeArray）
//    会被当成一个 ingredient 解析，抛 "Failed to read ingredient from NativeArray"，
//    导致整段 add 失败、整页物品消失。必须用 Java.to(stacks, '...ItemStack[]') 转成真数组。
//
// 单个条目坏掉（旧 NBT、id 不存在、物品已在页内）只跳过这一条。
global.cdTabFlatten = function (value, out) {
  if (value === null || value === undefined) return;
  if (typeof value === 'string') {
    out.push(value);
    return;
  }
  if (typeof value.getItem === 'function') {
    out.push(value);
    return;
  }
  if (typeof value.length === 'number') {
    for (let i = 0; i < value.length; i++) {
      global.cdTabFlatten(value[i], out);
    }
    return;
  }
  out.push(value);
};

global.cdTabToStacks = function (entries) {
  const flat = [];
  global.cdTabFlatten(entries, flat);
  const stacks = [];
  flat.forEach((entry) => {
    try {
      const stack = entry && typeof entry.getItem === 'function' ? entry : Item.of(String(entry));
      if (stack && !stack.isEmpty()) stacks.push(stack);
    } catch (err) {
      // 单个 id 解析失败：跳过
    }
  });
  return stacks;
};

// 同一页内去重用的 key 表：按 event 对象身份区分，换页自动重置。
let cdTabCurrentEvent = null;
let cdTabSeenKeys = {};

function cdTabStackKey(stack) {
  try {
    const id = String(stack.getItem().getId().toString());
    const count = String(stack.getCount());
    let comp = '';
    try {
      comp = String(stack.getComponents().toString());
    } catch (e0) {
      comp = '';
    }
    return id + '#' + count + '#' + comp;
  } catch (e) {
    return String(stack);
  }
}

global.cdTabAdd = function (event, entries) {
  if (!event) return;
  if (cdTabCurrentEvent !== event) {
    cdTabCurrentEvent = event;
    cdTabSeenKeys = {};
  }
  let stacks;
  try {
    stacks = global.cdTabToStacks(entries);
  } catch (err) {
    return;
  }
  if (!stacks || stacks.length === 0) return;

  // 先按 id+数量+组件去重，避免 CDR 多份清单重叠导致同一物品在一页里出现多次
  const unique = [];
  for (let i = 0; i < stacks.length; i++) {
    const key = cdTabStackKey(stacks[i]);
    if (cdTabSeenKeys[key]) continue;
    cdTabSeenKeys[key] = true;
    unique.push(stacks[i]);
  }
  if (unique.length === 0) return;

  try {
    event.add(Java.to(unique, 'net.minecraft.world.item.ItemStack[]'));
    return;
  } catch (err) {
    // 整批失败：这批里至少有一个 stack 的组件 1.21 不认，退回逐条添加，
    // 不能整批丢掉，否则整页物品会凭空消失。
  }
  for (let i = 0; i < unique.length; i++) {
    try {
      event.add(Java.to([unique[i]], 'net.minecraft.world.item.ItemStack[]'));
    } catch (err2) {
      // 单条失败才真的跳过
    }
  }
};

global.cdTabRemove = function (event, entries) {
  if (!event) return;
  const flat = [];
  global.cdTabFlatten(entries, flat);
  flat.forEach((entry) => {
    try {
      event.remove(Java.to([Item.of(String(entry))], 'net.minecraft.world.item.ItemStack[]'));
    } catch (err) {
      // 单个条目移除失败：跳过
    }
  });
};
