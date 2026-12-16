// priority: 1250
// client 脚本公共工具（1.21.1 / KubeJS 2101.7）

/** 当前是否按住 Shift */
function cdShift() {
  try {
    return Java.loadClass('net.minecraft.client.gui.screens.Screen').hasShiftDown();
  } catch (err) {
    return false;
  }
}

/** 当前是否按住 Ctrl */
function cdCtrl() {
  try {
    return Java.loadClass('net.minecraft.client.gui.screens.Screen').hasControlDown();
  } catch (err) {
    return false;
  }
}

// ── Recipe Viewer 兼容层 ──────────────────────────────────────────────// KubeJS 2101 用 RecipeViewerEvents 取代了 1.20 的 JEIEvents，回调方法名也不同。
// 这里做一层兼容：旧脚本的 e.add / e.hide / e.addItem 都映射到新事件对象的方法。

function cdViewerAdd(type, cb) {
  try {
    RecipeViewerEvents.addEntries(type, (e) => {
      try {
        cb({
          add: (x) => e.add(x),
          remove: (x) => e.remove(x),
        });
      } catch (err) {
        console.warn('[RecipeViewer] add 回调失败 ' + type + ': ' + err);
      }
    });
  } catch (err) {
    console.warn('[RecipeViewer] addEntries 注册失败 ' + type + ': ' + err);
  }
}

function cdViewerRemove(type, cb) {
  try {
    RecipeViewerEvents.removeEntries(type, (e) => {
      try {
        cb({
          hide: (x) => (e.remove ? e.remove(x) : null),
          remove: (x) => (e.remove ? e.remove(x) : null),
        });
      } catch (err) {
        console.warn('[RecipeViewer] remove 回调失败 ' + type + ': ' + err);
      }
    });
  } catch (err) {
    console.warn('[RecipeViewer] removeEntries 注册失败 ' + type + ': ' + err);
  }
}

function cdViewerRemoveRecipes(cb) {
  try {
    RecipeViewerEvents.removeRecipes((e) => {
      try {
        cb(e);
      } catch (err) {
        console.warn('[RecipeViewer] removeRecipes 回调失败: ' + err);
      }
    });
  } catch (err) {
    console.warn('[RecipeViewer] removeRecipes 注册失败: ' + err);
  }
}

function cdViewerInformation(type, cb) {
  try {
    RecipeViewerEvents.addInformation(type, (e) => {
      try {
        cb({
          add: (k, t) => e.add(k, t),
          addItem: (k, t) => e.add(k, t),
        });
      } catch (err) {
        console.warn('[RecipeViewer] information 回调失败: ' + err);
      }
    });
  } catch (err) {
    console.warn('[RecipeViewer] addInformation 注册失败: ' + err);
  }
}

/** 物品是否已注册；tooltip 里 e.add/e.modify 遇到不存在的 id 会直接抛错，需先判断 */
function cdItemExists(id) {
  try {
    return BuiltInRegistries.ITEM.containsKey(String(id));
  } catch (err) {
    return false;
  }
}

/** 注册物品装饰前先确认物品存在，避免引用未安装 mod 的物品导致注册阶段抛错 */
function cdRegisterDecoration(e, id, a, b) {
  try {
    if (!BuiltInRegistries.ITEM.containsKey(id)) {
      console.info('[装饰跳过] 物品不存在: ' + id);
      return;
    }
  } catch (err) {
    return;
  }
  if (b !== undefined) {
    e.register(id, a, b);
  } else {
    e.register(id, a);
  }
}
