// priority: 1050

let MoneyUtil = {};

MoneyUtil.getMoneyChain = function () {
  // 1.21 的 Core 不再暴露 CDConfig.moneyChain（已并入 ModConfigSpec.MONEY_CHAIN），
  // 默认值与 config/createdelightcore-common.toml 的 moneyChain 一致，为 "main"。
  try {
    let api = global.CDLightmansCurrencyApi;
    let cfg = api == null ? null : api.CDConfig;
    if (cfg != null && cfg.moneyChain != null) return String(cfg.moneyChain);
  } catch (err) {
    console.warn('[money] 读取 moneyChain 失败，回退默认值 main: ' + err);
  }
  return 'main';
};

MoneyUtil.coinValueFromBase = function (value) {
  return global.CDLightmansCurrencyApi.CoinValue['fromNumber(java.lang.String,long)'](
    MoneyUtil.getMoneyChain(),
    value
  );
};

MoneyUtil.coinValueFromItemOrValue = function (item, value) {
  return global.CDLightmansCurrencyApi.CoinValue.fromItemOrValue(Item.of(item).item, value);
};

MoneyUtil.insertPlayerMoney = function (player, moneyValue) {
  global.CDLightmansCurrencyApi.MoneyAPI.getApi()
    .GetPlayersMoneyHandler(player)
    .insertMoney(moneyValue, false);
};

MoneyUtil.playerCanAfford = function (player, value) {
  let coinValue = MoneyUtil.coinValueFromBase(value);
  let handler = global.CDLightmansCurrencyApi.MoneyAPI.getApi().GetPlayersMoneyHandler(player);
  return handler.getStoredMoney().containsValue(coinValue);
};

MoneyUtil.extractPlayerMoney = function (player, value) {
  let coinValue = MoneyUtil.coinValueFromBase(value);
  let handler = global.CDLightmansCurrencyApi.MoneyAPI.getApi().GetPlayersMoneyHandler(player);
  if (!handler.getStoredMoney().containsValue(coinValue)) return false;
  let extracted = handler.extractMoney(coinValue, false);
  return extracted != null && extracted.containsValue(coinValue);
};

MoneyUtil.getItemId = function (item) {
  return global.CDLightmansCurrencyApi.ForgeRegistries.ITEMS.getKey(item).toString();
};

MoneyUtil.getCoinName = function (item) {
  return global.CDLightmansCurrencyApi.ForgeRegistries.ITEMS.getKey(item)
    .getPath()
    .replace('_coin', '');
};

MoneyUtil.addCoreCoinDownExchangeRecipes = function (e) {
  let chain = global.CDLightmansCurrencyApi.CoinAPI.getApi().ChainData(MoneyUtil.getMoneyChain());
  if (chain == null) return;

  chain.getCoreChain().forEach((entry) => {
    let lowerExchange = entry.getLowerExchange();
    if (lowerExchange == null) return;

    let input = entry.getCoin();
    let output = lowerExchange.getFirst().getCoin();
    let count = Number(lowerExchange.getSecond());

    e.recipes.minecraft
      .crafting_shapeless(Item.of(MoneyUtil.getItemId(output), count), [MoneyUtil.getItemId(input)])
      .id(`createdelightcore:${MoneyUtil.getCoinName(input)}_2_${MoneyUtil.getCoinName(output)}`);
  });
};

/**
 * 将数字的值转化为含有货币的列表
 * @param {number} value 价值，以基础钱币（铁币）为基础
 * @returns {Internal.List<Internal.ItemStack>}
 */
MoneyUtil.convertBaseValueToItems = function (value) {
  /** @type {Internal.CoinValue} */
  let coinValue = MoneyUtil.coinValueFromBase(value);
  if (coinValue.getAsItemList) return coinValue.getAsItemList();
  return ['minecraft:air'];
};

/**
 * 将数字的值转化为对应显示的字符串
 * @param {number} values 价值，以基础钱币（铁币）为基础
 */
MoneyUtil.convertBaseValueToString = function (values) {
  let component = Component.of('');
  if (values > 0)
    MoneyUtil.convertBaseValueToItems(values).forEach((item) => {
      switch (item.id) {
        case 'createdelightcore:iron_coin':
          component
            .append(item.count.toString())
            .append(Component.of('§f\uAA01§r').font('createdelightcore:coin_font'))
            .append(' ');
          break;
        case 'createdelightcore:copper_coin':
          component
            .append(item.count.toString())
            .append(Component.of('§f\uAA02§r').font('createdelightcore:coin_font'))
            .append(' ');
          break;
        case 'createdelightcore:gold_coin':
          component
            .append(item.count.toString())
            .append(Component.of('§f\uAA03§r').font('createdelightcore:coin_font'))
            .append(' ');
          break;
        case 'createdelightcore:emerald_coin':
          component
            .append(item.count.toString())
            .append(Component.of('§f\uAA04§r').font('createdelightcore:coin_font'))
            .append(' ');
          break;
        case 'createdelightcore:netherite_coin':
          component
            .append(item.count.toString())
            .append(Component.of('§f\uAA05§r').font('createdelightcore:coin_font'))
            .append(' ');
          break;
      }
    });
  else component = Component.of('§f\uAA01§r').font('createdelightcore:coin_font');
  return component;
};

/**
 *
 * @param {Internal.ItemStack} itemStack
 * @returns
 */
MoneyUtil.calculateFoodValue = function (itemStack) {
  // 1. 尝试获取预设的 OEV 价值
  let baseValue = OEV$ItemValueManager.getValue(itemStack);

  // 2. 如果没有预设价值，则尝试根据食物属性计算基于营养的价值
  if (baseValue <= 0) {
    // 1.21：食物属性改由 minecraft:food 组件承载，getFoodProperties 已移除
    let prop = null;
    try {
      prop = itemStack.get('minecraft:food');
    } catch (err) {
      prop = null;
    }
    // 不是食物且没有预设价值，直接返回不可出售标识 (-1)
    if (prop == null) return -1;

    let nutrition = prop.nutrition();
    let saturationModifier = prop.saturation();

    // 计算效果加成（1.21 的 PossibleEffect 只有概率，没有等级，统一按 +2 计）
    let effectScore = 1;
    prop.effects().forEach(() => {
      effectScore += 2;
    });
    let effMultipler = Math.sqrt(effectScore);

    // 基于默认面包作为参考基准计算价格 (nutrition=6, saturation=0.6)
    nutrition = Math.max(nutrition, 1);
    saturationModifier = Math.max(saturationModifier, 0.1);
    baseValue = (nutrition / 6) * (saturationModifier / 0.6) * 5 * effMultipler;
  }

  // 3. 统一处理所有有价值物品的品质（Quality）倍率修正
  if (baseValue > 0) {
    let quality = global.CDStartupJavaClasses.$QualityUtils.getQuality(itemStack);
    if (quality.level() !== 0) {
      let multiplier = Math.round(
        Math.sqrt(2 / global.CDStartupJavaClasses.$QualityConfig.getChance(quality))
      );
      return baseValue * multiplier;
    }
  }

  return baseValue;
};

global.MoneyUtil = MoneyUtil;
