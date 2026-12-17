function toArray(iterable) {
  let arr = [];
  if (!iterable) return arr;

  try {
    if (typeof iterable.size === 'function' && typeof iterable.get === 'function') {
      let size = iterable.size();
      for (let i = 0; i < size; i++) {
        try {
          arr.push(iterable.get(i));
        } catch (e) {
          logSkippedItem(iterable, 'toArray:get', e);
        }
      }
      return arr;
    }

    if (Array.isArray(iterable) || iterable.length !== undefined) {
      for (let i = 0; i < iterable.length; i++) {
        try {
          arr.push(iterable[i]);
        } catch (e) {
          logSkippedItem(iterable, 'toArray:index', e);
        }
      }
      return arr;
    }

    if (typeof iterable.forEach === 'function') {
      iterable.forEach((item) => arr.push(item));
    }
  } catch (e) {
    logSkippedItem(iterable, 'toArray', e);
  }

  return arr;
}

function safeExtractItem(item) {
  if (!item) return null;

  let stack = null;
  let chance = 1.0;

  try {
    if (typeof item.getStack === 'function') {
      stack = item.getStack();
    }
  } catch (e) {
    logSkippedItem(item, 'safeExtractItem:getStack', e);
  }

  if (!stack) {
    try {
      if (item.stack) stack = item.stack;
    } catch (e) {
      logSkippedItem(item, 'safeExtractItem:stack', e);
    }
  }

  if (!stack) {
    try {
      if (typeof item.getCount === 'function' && typeof item.isEmpty === 'function') {
        stack = item;
      }
    } catch (e) {
      logSkippedItem(item, 'safeExtractItem:itemStack', e);
    }
  }

  if (!stack) return null;

  try {
    if (typeof item.getChance === 'function') {
      chance = item.getChance();
    } else if (typeof item.chance === 'number') {
      chance = item.chance;
    }
  } catch (e) {
    logSkippedItem(item, 'safeExtractItem:chance', e);
  }

  try {
    if (typeof stack.isEmpty !== 'function' || stack.isEmpty()) return null;
    if (typeof stack.getCount !== 'function') return null;

    let count = stack.getCount();
    if (count <= 0) return null;

    return { stack: stack, count: count, chance: chance };
  } catch (e) {
    logSkippedItem(item, 'safeExtractItem:validate', e);
    return null;
  }
}

function logSkippedItem(item, source, error) {
  try {
    let info = item && item.getClass ? item.getClass().getName() : typeof item;
    let value = 'n/a';
    try {
      value = String(item);
    } catch (ignored) {}
    let errMsg = error && error.message ? error.message : String(error);
    console.warn(
      '[OneEnoughValue] Skipped in ' + source + ': ' + info + ' | ' + value + ' | ' + errMsg
    );
  } catch (e) {}
}

function calculateValueDistribution(items, itemCountMap, totalUnpricedCnt, consumedValue) {
  // 统计数量和已消耗的价值
  toArray(items).forEach((item) => {
    let extracted = safeExtractItem(item);
    if (!extracted) return;

    try {
      let itemId = String(extracted.stack.getItem().getId());

      // 黑名单内的物品不参与价值分配
      if (global.ValueBlackList.indexOf(itemId) !== -1) return;

      let expectedCount = extracted.count * extracted.chance;
      itemCountMap[itemId] = (itemCountMap[itemId] || 0.0) + expectedCount;

      let definedValue = global.FoodIngredientValueDict.get(itemId);
      if (definedValue !== undefined) {
        consumedValue += definedValue * expectedCount;
      } else {
        totalUnpricedCnt += expectedCount;
      }
    } catch (e) {
      logSkippedItem(item, 'calculateValueDistribution:process', e);
    }
  });

  // 修复：确保返回对象的语法正确
  return {
    itemCountMap: itemCountMap,
    totalUnpricedCnt: totalUnpricedCnt,
    consumedValue: consumedValue,
  };
}

// [CDPort 1.21] OEVEvents.addRecipeHandler 在本版本不存在，KubeJS 会记 Unknown event 错误，此段已停用
