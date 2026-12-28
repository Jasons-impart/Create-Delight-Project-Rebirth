if (global.hasMod('oneenoughvalue')) {
  (() => {
    let BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
    let OEVRegisterRecipeHandlersEvent = Java.loadClass(
      'com.sighs.oneenoughvalue.api.event.OEVRegisterRecipeHandlersEvent'
    );
    let RecipeHandler = Java.loadClass('com.sighs.oneenoughvalue.server.recipe.api.RecipeHandler');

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

      // Create 6 ProcessingOutput#getStack()
      try {
        if (typeof item.getStack === 'function') {
          stack = item.getStack();
        }
      } catch (e) {
        logSkippedItem(item, 'safeExtractItem:getStack', e);
      }

      // Farmer's Delight 1.3.2 ChanceResult#stack()
      if (!stack) {
        try {
          if (typeof item.stack === 'function') {
            stack = item.stack();
          } else if (item.stack != null) {
            stack = item.stack;
          }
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
        } else if (typeof item.chance === 'function') {
          chance = item.chance();
        } else if (typeof item.chance === 'number') {
          chance = item.chance;
        }
        let numericChance = Number(chance);
        chance = Number.isFinite(numericChance) ? numericChance : 1.0;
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
        let info =
          item && typeof item.getClass === 'function' ? item.getClass().getName() : typeof item;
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

    function itemIdOfStack(stack) {
      return String(BuiltInRegistries.ITEM.getKey(stack.getItem()));
    }

    function isBlacklisted(itemId) {
      return Array.isArray(global.ValueBlackList) && global.ValueBlackList.indexOf(itemId) !== -1;
    }

    function definedFoodValue(itemId) {
      if (!global.FoodIngredientValueDict) {
        return undefined;
      }
      return global.FoodIngredientValueDict.get(itemId);
    }

    function getRollableEntries(recipe) {
      let rawResults = null;
      let normalized = false;

      try {
        if (typeof recipe.getRollableResults === 'function') {
          let results = recipe.getRollableResults();
          if (results != null) {
            rawResults = toArray(results);
          }
        }
      } catch (e) {
        logSkippedItem(recipe, 'rollableEntries:getRollableResults', e);
      }

      if (rawResults == null || rawResults.length === 0) {
        rawResults = null;
        try {
          // Create 6 SequencedAssemblyRecipe.resultPool stores relative weights in ProcessingOutput.chance.
          if (recipe.resultPool != null) {
            rawResults = toArray(recipe.resultPool);
            normalized = true;
          }
        } catch (e) {
          logSkippedItem(recipe, 'rollableEntries:resultPool', e);
        }
      }

      if (rawResults == null || rawResults.length === 0) {
        return null;
      }

      let entries = [];
      rawResults.forEach((item) => {
        let extracted = safeExtractItem(item);
        if (extracted) {
          entries.push(extracted);
        }
      });
      if (entries.length === 0) {
        return null;
      }

      if (normalized) {
        let totalWeight = 0.0;
        entries.forEach((entry) => {
          totalWeight += Number(entry.chance);
        });
        if (totalWeight > 0) {
          entries.forEach((entry) => {
            entry.chance = Number(entry.chance) / totalWeight;
          });
        }
      }

      return { entries: entries, normalized: normalized };
    }

    function calculateEntryDistribution(entries, itemCountMap, totalUnpricedCnt, consumedValue) {
      // 统计数量和已消耗的价值（entries 已由 safeExtractItem 归一化）
      entries.forEach((entry) => {
        try {
          let itemId = itemIdOfStack(entry.stack);

          // 黑名单内的物品不参与价值分配
          if (isBlacklisted(itemId)) return;

          let expectedCount = entry.count * entry.chance;
          itemCountMap[itemId] = (itemCountMap[itemId] || 0.0) + expectedCount;

          let definedValue = definedFoodValue(itemId);
          if (definedValue !== undefined) {
            consumedValue += definedValue * expectedCount;
          } else {
            totalUnpricedCnt += expectedCount;
          }
        } catch (e) {
          logSkippedItem(entry.stack, 'calculateEntryDistribution:process', e);
        }
      });

      return {
        itemCountMap: itemCountMap,
        totalUnpricedCnt: totalUnpricedCnt,
        consumedValue: consumedValue,
      };
    }

    function collectInputs(recipe) {
      let inputs = [];
      try {
        let ingredients = recipe.getIngredients();
        toArray(ingredients).forEach((i) => inputs.push(i));

        // 序列组装配方
        if (typeof recipe.getSequence === 'function') {
          let loops = 1;
          try {
            if (typeof recipe.getLoops === 'function') {
              loops = Math.max(1, Math.round(Number(recipe.getLoops())));
            }
          } catch (e) {
            logSkippedItem(recipe, 'inputGetter:getLoops', e);
          }

          try {
            // 添加起始原料，注意这里的方法和上面不是同一个（少个s）
            let startIngredient = recipe.getIngredient();
            if (startIngredient) inputs.push(startIngredient);
          } catch (e) {
            logSkippedItem(recipe, 'inputGetter:startIngredient', e);
          }

          try {
            toArray(recipe.getSequence()).forEach((step) => {
              try {
                let stepRecipe = step.getRecipe();
                // 机械手配方不消耗手持物品时的特殊处理
                if (
                  typeof stepRecipe.shouldKeepHeldItem === 'function' &&
                  stepRecipe.shouldKeepHeldItem()
                ) {
                  return;
                }

                let stepIngs = stepRecipe.getIngredients();
                if (stepIngs && typeof stepIngs.size === 'function' && stepIngs.size() === 2) {
                  // 序列组装每轮都消耗一次该步骤原料，按 loops 次数计入。
                  for (let i = 0; i < loops; i++) {
                    inputs.push(stepIngs.get(1));
                  }
                }
              } catch (e) {
                logSkippedItem(step, 'inputGetter:sequenceStep', e);
              }
            });
          } catch (e) {
            logSkippedItem(recipe, 'inputGetter:sequence', e);
          }
        }
      } catch (e) {
        logSkippedItem(recipe, 'inputGetter', e);
      }
      return inputs;
    }

    function collectOutputs(recipe, registryAccess) {
      try {
        let stack = recipe.getResultItem(registryAccess);
        if (!stack || stack.isEmpty() || stack.getCount() === 0) return [];
        return [stack];
      } catch (e) {
        logSkippedItem(recipe, 'outputGetter', e);
        return [];
      }
    }

    function applyRecipeValues(recipe, stacks, totalValue, setter, multiplier) {
      try {
        let currentTotalValue = totalValue * multiplier;

        // 1. 初始化变量
        let itemCountMap = {};
        let totalUnpricedCnt = 0.0;
        let consumedValue = 0.0;

        // 2. 优先使用 rollable entries；其已包含第 0 个输出，避免与 getResultItem 重复计数。
        let rollable = getRollableEntries(recipe);
        let entries = [];
        if (rollable != null && rollable.entries && rollable.entries.length > 0) {
          entries = rollable.entries;
        } else {
          toArray(stacks).forEach((item) => {
            let extracted = safeExtractItem(item);
            if (extracted) {
              entries.push(extracted);
            }
          });
        }

        if (entries.length === 0) {
          return;
        }

        let distribution = calculateEntryDistribution(
          entries,
          itemCountMap,
          totalUnpricedCnt,
          consumedValue
        );
        itemCountMap = distribution.itemCountMap;
        totalUnpricedCnt = distribution.totalUnpricedCnt;
        consumedValue = distribution.consumedValue;

        // 3. 计算未定价物品的单价
        // IRecipeGenValueSetter.set expects an int; round to keep coercion deterministic.
        let valuePerUnpricedUnit = 1;
        if (currentTotalValue > 0 && totalUnpricedCnt > 0) {
          let remainingValue = currentTotalValue - consumedValue;
          valuePerUnpricedUnit = Math.max(1, Math.round(remainingValue / totalUnpricedCnt));
        }

        // 4. 统一设置价值；ItemValueManager.computeRecipeValue 会按 stack.getCount() 分摊。
        let processedIds = {};
        entries.forEach((entry) => {
          try {
            if (
              !entry.stack ||
              typeof entry.stack.isEmpty !== 'function' ||
              entry.stack.isEmpty()
            ) {
              return;
            }

            let itemId = itemIdOfStack(entry.stack);

            if (isBlacklisted(itemId)) return;
            if (definedFoodValue(itemId) !== undefined) return;
            if (processedIds[itemId]) return;
            processedIds[itemId] = true;

            let stackCount = Math.max(1, Math.round(Number(entry.stack.getCount())));
            setter.set(recipe, entry.stack, Math.round(valuePerUnpricedUnit * stackCount));
          } catch (e) {
            logSkippedItem(entry.stack, 'valueSetter:entries', e);
          }
        });
      } catch (e) {
        logSkippedItem(recipe, 'valueSetter:fatal', e);
      }
    }

    // OEV 1.1.1 calls RecipeHandlerManager.init() -> parseAllRecipes() from
    // ItemValueManager.onReload(), which ServerHandler.onTagUpdate() invokes on the
    // server-side TagsUpdatedEvent. KubeJS loads server_scripts earlier during
    // ServerScriptManager.createPackResources(), so this server-script listener is
    // already registered when the event fires on initial startup and /reload.
    NativeEvents.onEvent(OEVRegisterRecipeHandlersEvent, (event) => {
      // Use BuiltInRegistries.RECIPE_TYPE because OEV 1.1.1's
      // OEVRegisterRecipeHandlersEvent no longer exposes getAllRecipeType().
      BuiltInRegistries.RECIPE_TYPE.keySet().forEach((typeKey) => {
        try {
          let recipeType = BuiltInRegistries.RECIPE_TYPE.get(typeKey);
          if (!recipeType) {
            return;
          }

          let typeId = String(typeKey);
          let typeName = String(recipeType);
          let typePath = null;
          try {
            if (typeof typeKey.getPath === 'function') {
              typePath = String(typeKey.getPath());
            }
          } catch (e) {
            typePath = null;
          }
          let defaultMultiplier = global.DefaultRecipeValueMultiplier ?? 2;
          let multiplier = undefined;
          if (
            global.RecipeValueMultiplierDict &&
            typeof global.RecipeValueMultiplierDict.get === 'function'
          ) {
            if (typePath != null) {
              multiplier = global.RecipeValueMultiplierDict.get(typePath);
            }
            if (multiplier == null) {
              multiplier = global.RecipeValueMultiplierDict.get(typeName);
            }
            if (multiplier == null) {
              multiplier = global.RecipeValueMultiplierDict.get(typeId);
            }
          }
          if (multiplier == null) {
            multiplier = defaultMultiplier;
          }

          let handler = RecipeHandler.create(
            (recipe) => collectInputs(recipe),
            (recipe, registryAccess) => collectOutputs(recipe, registryAccess),
            (recipe, stacks, totalValue, setter) =>
              applyRecipeValues(recipe, stacks, totalValue, setter, multiplier)
          );
          event.register(recipeType, handler);
        } catch (e) {
          logSkippedItem(typeKey, 'registerRecipeHandler', e);
        }
      });
    });
  })();
}
