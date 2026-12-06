let TradeUtil = {};
/**
 *
 * @param {Internal.VillagerTradingEventJS} e
 * @param {Internal.VillagerProfession_} villager
 * @param {[InputItem_[], InputItem_][]} trades
 * @param {number} index
 */
TradeUtil.replaceVillageTradeIndex = function (e, villager, trades, index) {
  // if (villager.startsWith("minecraft:") || !villager.includes(":"))
  //     e.removeVanillaTrades([villager], index)
  // else
  if (typeof e.removeModdedTrades === 'function') e.removeModdedTypedTrades([villager], index);
  this.addVillageTradeIndex(e, villager, trades, index);
};
/**
 *
 * @param {Internal.VillagerTradingEventJS} e
 * @param {Internal.VillagerProfession_} villager
 * @param {[InputItem_[], InputItem_][]} trades
 * @param {number} index
 */
TradeUtil.addVillageTradeIndex = function (e, villager, trades, index) {
    const okStack = (v) => (Array.isArray(v) ? v.every(okStack) : cd_stack_ok(v));
    trades.forEach((trade) => {
      try {
        if (!okStack(trade[0]) || !okStack(trade[1])) return;
        e.addTrade(villager, index, trade[0], trade[1]);
      } catch (err) {}
    });
};
/**
 *
 * @returns {Internal.TraderAPIImpl}
 */
TradeUtil.getTradeAPI = function () {
  return global.CDServerJavaClasses.$TraderAPI.getApi();
};

ItemEvents.rightClicked('minecraft:stick', (e) => {
  // let trader = TradeUtil.getTradeAPI().GetTrader(false, 4)
});
