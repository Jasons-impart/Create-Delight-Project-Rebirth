// priority: 100

/**
 *
 * @param {Internal.ServerPlayer} player
 * @returns {number}
 */
function GetPlayerDifficulty(player) {
  return Difficulty.getPlayerRawValue(player);
}
