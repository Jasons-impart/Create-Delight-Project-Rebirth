// priority: 1000

/**
 * 使用 MoreJS 0.16.0 的 villagerTrades 事件替换指定职业与等级的模组交易。
 * Replaces modded trades for a profession and level using MoreJS 0.16.0.
 *
 * @param {unknown} event
 * @param {string} villager
 * @param {[string[], string][]} trades
 * @param {number} level
 */
function replace_villager_trades(event, villager, trades, level) {
  event.removeModdedTypedTrades([villager], level);
  trades.forEach((trade) => {
    event.addTrade(villager, level, trade[0], trade[1]);
  });
}
