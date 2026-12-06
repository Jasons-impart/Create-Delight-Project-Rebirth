let Difficulty = {};

/**
 *
 * @param {Internal.ServerPlayer} player
 * @returns {number}
 */
let CDPlayerDifficultyType = null;
let CDPlayerDifficultyUnavailable = false;

/** 1.21 Improved Mobs 用 TenshiLib attachment 存玩家难度（1.20 的 capability API 已删除）。 */
function cdPlayerDifficultyAttachment() {
  if (CDPlayerDifficultyType != null) return CDPlayerDifficultyType;
  if (CDPlayerDifficultyUnavailable) return null;
  try {
    CDPlayerDifficultyType = Java.loadClass(
      'io.github.flemmli97.improvedmobs.common.registry.ImprovedMobsAttachments'
    ).PLAYER_DIFFICULTY.get();
    return CDPlayerDifficultyType;
  } catch (e) {
    CDPlayerDifficultyUnavailable = true;
    console.warn('[CDPort] Improved Mobs 难度 attachment 不可用: ' + e);
    return null;
  }
}

Difficulty.SYNC_PACKET = 'createdelight_difficulty_sync';

/** 把当前难度推给客户端 HUD。 */
Difficulty.syncToClient = function (player, value) {
  if (player == null) return;
  try {
    player.sendData(Difficulty.SYNC_PACKET, { value: Number(value) });
  } catch (e) {}
};

/**
 *
 * @param {Internal.ServerPlayer} player
 * @returns {number}
 */
Difficulty.getPlayerRawValue = function (player) {
  try {
    var cdAtt = cdPlayerDifficultyAttachment();
    if (cdAtt != null) {
      var cdData = cdAtt.get(player);
      if (cdData != null) return cdData.getDifficultyLevel();
    }
  } catch (e) {}
  // 老版本（1.20 capability）兜底，CDPR 里通常走不到
  try {
    return global.CDServerJavaClasses.$CrossPlatformStuff.INSTANCE.getPlayerDifficultyData(
      player
    ).get().difficultyLevel;
  } catch (e) {
    return 0;
  }
};

Difficulty.setPlayerRawValue = function (player, number) {
  Difficulty.cache = number;
  try {
    var cdAtt = cdPlayerDifficultyAttachment();
    if (cdAtt != null) {
      var cdData = cdAtt.get(player);
      if (cdData != null) {
        cdData.setDifficultyLevel(Number(number));
        Difficulty.syncToClient(player, Number(number));
        return number;
      }
    }
  } catch (e) {
    console.warn('[CDPort] 写入 Improved Mobs 难度失败: ' + e);
  }
  try {
    return global.CDServerJavaClasses.$CrossPlatformStuff.INSTANCE.getPlayerDifficultyData(player)
      .get()
      .setDifficultyLevel(number);
  } catch (e) {
    return number;
  }
};

Difficulty.getPlayerTier = function (player) {
  for (let index = 0; index < this.tierThreshold.length; index++) {
    if (this.getPlayerRawValue(player) <= this.tierThreshold[index]) return index;
  }
  return this.tierThreshold.length;
};

Difficulty.getPlayerCurrentProcess = function (player) {
  let tier = Difficulty.getPlayerTier(player);
  let rawValue = Difficulty.getPlayerRawValue(player);
  if (tier != this.tierThreshold.length) {
    return (
      (rawValue - this.tierThreshold[tier]) /
      (this.tierThreshold[tier + 1] - this.tierThreshold[tier])
    );
  } else return 0;
};

Difficulty.setPlayerCurrentProcess = function (player, process) {
  let tier = Difficulty.getPlayerTier(player);
  if (tier != this.tierThreshold.length) {
    Difficulty.setPlayerRawValue(
      player,
      (this.tierThreshold[tier + 1] - this.tierThreshold[tier]) * process + this.tierThreshold[tier]
    );
  }
};

Difficulty.getPlayerCurrentProcessValue = function (player, process) {
  let tier = Difficulty.getPlayerTier(player);
  if (tier != this.tierThreshold.length)
    return (
      this.tierThreshold[tier - 1] +
      (this.tierThreshold[tier] - this.tierThreshold[tier - 1]) * process
    );
  else return this.tierThreshold[tier - 1];
};

PlayerEvents.loggedIn((e) => {
  Difficulty.cache = Difficulty.getPlayerRawValue(e.player);
  Difficulty.syncToClient(e.player, Difficulty.cache);
});

// 难度会随游戏进程/死亡/任务变化，定时把服务器权威值同步给客户端 HUD
PlayerEvents.tick((e) => {
  if (e.player.age % 40 != 0) return;
  Difficulty.cache = Difficulty.getPlayerRawValue(e.player);
  Difficulty.syncToClient(e.player, Difficulty.cache);
});

Difficulty.tierThreshold = [0, 100, 200, 300, 450, 600];

Difficulty.tierLangKeys = [
  'difficulty.createdelight.tier.0',
  'difficulty.createdelight.tier.1',
  'difficulty.createdelight.tier.2',
  'difficulty.createdelight.tier.3',
  'difficulty.createdelight.tier.4',
  'difficulty.createdelight.tier.5',
  'difficulty.createdelight.tier.6',
];

Difficulty.getTierFromValue = function (value) {
  for (let index = 0; index < this.tierThreshold.length; index++) {
    if (value <= this.tierThreshold[index]) return index;
  }
  return this.tierThreshold.length;
};
