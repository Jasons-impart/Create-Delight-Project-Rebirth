// priority: 800

// Ported from CDR 0.4.8.18 kubejs/startup_scripts/utils/money.js for 1.21.1 / KubeJS 7.
// Runs after util.js (priority 900) so global.hasMod() is available.
(() => {
  let BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
  let ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');

  let hasLightmansCurrency = global.hasMod('lightmanscurrency');
  let hasOneEnoughValue = global.hasMod('oneenoughvalue');
  let hasQualityFood = global.hasMod('quality_food');
  let hasCreateDelightCore = global.hasMod('createdelightcore');

  let CoinValue = hasLightmansCurrency
    ? Java.loadClass('io.github.lightman314.lightmanscurrency.api.money.value.builtin.CoinValue')
    : null;
  let MoneyAPI = hasLightmansCurrency
    ? Java.loadClass('io.github.lightman314.lightmanscurrency.api.money.MoneyAPI')
    : null;
  let CoinAPI = hasLightmansCurrency
    ? Java.loadClass('io.github.lightman314.lightmanscurrency.api.money.coins.CoinAPI')
    : null;

  let OEVItemValueManager = hasOneEnoughValue
    ? Java.loadClass('com.sighs.oneenoughvalue.manager.ItemValueManager').instance
    : null;

  let QualityUtils = hasQualityFood
    ? Java.loadClass('de.cadentem.quality_food.util.QualityUtils')
    : null;
  let QualityFoodCompat =
    hasQualityFood && hasCreateDelightCore
      ? Java.loadClass('io.github.jasonsimpart.compat.qualityfood.QualityFoodCompat')
      : null;

  let MoneyUtil = {};

  MoneyUtil.getMoneyChain = function () {
    return CoinAPI != null ? String(CoinAPI.MAIN_CHAIN) : 'main';
  };

  MoneyUtil.coinValueFromBase = function (value) {
    if (CoinValue == null) {
      return null;
    }
    let fromNumber = CoinValue['fromNumber(java.lang.String,long)'] || CoinValue.fromNumber;
    return fromNumber(MoneyUtil.getMoneyChain(), value);
  };

  MoneyUtil.coinValueFromItemOrValue = function (item, value) {
    if (CoinValue == null) {
      return null;
    }
    return CoinValue.fromItemOrValue(Item.of(item).item, value);
  };

  MoneyUtil.insertPlayerMoney = function (player, moneyValue) {
    if (MoneyAPI == null || moneyValue == null) {
      return;
    }
    let handler = MoneyAPI.getApi().GetPlayersMoneyHandler(player);
    if (handler == null) {
      return;
    }
    handler.insertMoney(moneyValue, false);
  };

  MoneyUtil.playerCanAfford = function (player, value) {
    if (MoneyAPI == null) {
      return false;
    }
    let coinValue = MoneyUtil.coinValueFromBase(value);
    if (coinValue == null) {
      return false;
    }
    let handler = MoneyAPI.getApi().GetPlayersMoneyHandler(player);
    return handler != null && handler.getStoredMoney().containsValue(coinValue);
  };

  MoneyUtil.extractPlayerMoney = function (player, value) {
    if (MoneyAPI == null) {
      return false;
    }
    let coinValue = MoneyUtil.coinValueFromBase(value);
    if (coinValue == null) {
      return false;
    }
    let handler = MoneyAPI.getApi().GetPlayersMoneyHandler(player);
    if (handler == null || !handler.getStoredMoney().containsValue(coinValue)) {
      return false;
    }
    let extracted = handler.extractMoney(coinValue, false);
    // LC 2.3 returns the un-extracted remainder; full success returns MoneyValue.empty().
    return extracted != null && extracted.isEmpty();
  };

  MoneyUtil.getItemId = function (item) {
    let target = item != null && typeof item.getItem === 'function' ? item.getItem() : item;
    return String(BuiltInRegistries.ITEM.getKey(target));
  };

  MoneyUtil.getCoinName = function (item) {
    let target = item != null && typeof item.getItem === 'function' ? item.getItem() : item;
    return String(BuiltInRegistries.ITEM.getKey(target).getPath()).replace('_coin', '');
  };

  MoneyUtil.addCoreCoinDownExchangeRecipes = function (e) {
    if (CoinAPI == null) {
      return;
    }
    let chain = CoinAPI.getApi().ChainData(MoneyUtil.getMoneyChain());
    if (chain == null) {
      return;
    }

    chain.getCoreChain().forEach((entry) => {
      let lowerExchange = entry.getLowerExchange();
      if (lowerExchange == null) {
        return;
      }

      let input = entry.getCoin();
      let output = lowerExchange.getFirst().getCoin();
      let count = Number(lowerExchange.getSecond());

      e.recipes.minecraft
        .crafting_shapeless(Item.of(MoneyUtil.getItemId(output), count), [
          MoneyUtil.getItemId(input),
        ])
        .id(
          `createdelightcore:lightmanscurrency/${MoneyUtil.getCoinName(input)}_2_${MoneyUtil.getCoinName(output)}`
        );
    });
  };

  /**
   * 将数字的值转化为含有货币的列表
   * @param {number} value 价值，以基础钱币（铁币）为基础
   * @returns {Internal.List<Internal.ItemStack>}
   */
  MoneyUtil.convertBaseValueToItems = function (value) {
    let coinValue = MoneyUtil.coinValueFromBase(value);
    if (coinValue != null && typeof coinValue.getAsItemList === 'function') {
      let items = coinValue.getAsItemList();
      if (items != null) {
        return items;
      }
    }
    return [Item.of('minecraft:air')];
  };

  /**
   * 将数字的值转化为对应显示的字符串
   * @param {number} values 价值，以基础钱币（铁币）为基础
   */
  MoneyUtil.convertBaseValueToString = function (values) {
    let coinFont = ResourceLocation.parse('createdelight:coin_font');
    let coinIcon = (glyph) => {
      let text = `\u00A7f${glyph}\u00A7r`;
      return Text.literal(text).font(coinFont);
    };
    let component = Text.literal('');
    let appendedGlyph = false;
    let wholeValues = Math.floor(Number(values));
    if (wholeValues > 0) {
      MoneyUtil.convertBaseValueToItems(wholeValues).forEach((item) => {
        switch (String(item.id)) {
          case 'createdelightcore:iron_coin':
            component
              .append(Text.literal(String(item.count)))
              .append(coinIcon('\uAA01'))
              .append(Text.literal(' '));
            appendedGlyph = true;
            break;
          case 'createdelightcore:copper_coin':
            component
              .append(Text.literal(String(item.count)))
              .append(coinIcon('\uAA02'))
              .append(Text.literal(' '));
            appendedGlyph = true;
            break;
          case 'createdelightcore:gold_coin':
            component
              .append(Text.literal(String(item.count)))
              .append(coinIcon('\uAA03'))
              .append(Text.literal(' '));
            appendedGlyph = true;
            break;
          case 'createdelightcore:emerald_coin':
            component
              .append(Text.literal(String(item.count)))
              .append(coinIcon('\uAA04'))
              .append(Text.literal(' '));
            appendedGlyph = true;
            break;
          case 'createdelightcore:netherite_coin':
            component
              .append(Text.literal(String(item.count)))
              .append(coinIcon('\uAA05'))
              .append(Text.literal(' '));
            appendedGlyph = true;
            break;
        }
      });
    }
    if (!appendedGlyph) {
      component = coinIcon('\uAA01');
    }
    return component;
  };

  /**
   * @param {Internal.ItemStack} itemStack
   * @returns {number}
   */
  MoneyUtil.calculateFoodValue = function (itemStack) {
    if (itemStack == null) {
      return -1;
    }

    // 1. 尝试获取预设的 OEV 价值
    let baseValue = -1;
    if (OEVItemValueManager != null) {
      baseValue = Number(OEVItemValueManager.getValue(itemStack));
    }

    // 2. 如果没有预设价值，则尝试根据食物属性计算基于营养的价值
    if (baseValue <= 0) {
      // Use default item food properties so Quality Food does not pre-scale them (step 3 owns quality).
      let prop = itemStack.getItem().getDefaultInstance().getFoodProperties(null);
      // 不是食物且没有预设价值，直接返回不可出售标识 (-1)
      if (prop == null) {
        return -1;
      }

      // FoodProperties.saturation is the final saturation value (nutrition * modifier * 2) in 1.21.1.
      let rawNutrition = Number(prop.nutrition());
      let nutrition = Math.max(rawNutrition, 1);
      let saturationModifier = Math.max(Number(prop.saturation()) / (2.0 * nutrition), 0.1);

      // 计算效果加成
      let effectScore = 1;
      let effects = prop.effects();
      if (effects != null) {
        effects.forEach((possibleEffect) => {
          try {
            let effect = possibleEffect.effect();
            if (effect != null) {
              effectScore += 2 + effect.getAmplifier();
            }
          } catch (e) {}
        });
      }
      let effMultipler = Math.sqrt(effectScore);

      // 基于默认面包作为参考基准计算价格 (nutrition=6, saturation=0.6)
      baseValue = (nutrition / 6) * (saturationModifier / 0.6) * 5 * effMultipler;
    }

    // 3. 统一处理所有有价值物品的品质（Quality）倍率修正
    if (baseValue > 0 && hasQualityFood) {
      let quality = null;
      try {
        if (QualityFoodCompat != null) {
          quality = QualityFoodCompat.getQualityData(itemStack);
        } else if (QualityUtils != null) {
          quality = QualityUtils.getQuality(itemStack);
        }
      } catch (e) {
        quality = null;
      }
      if (quality != null && Number(quality.level()) > 0) {
        let chance = Number(quality.getType().value().chance());
        if (chance > 0) {
          let multiplier = Math.round(Math.sqrt(2 / chance));
          return baseValue * multiplier;
        }
      }
    }

    return baseValue;
  };

  global.MoneyUtil = MoneyUtil;
})();
