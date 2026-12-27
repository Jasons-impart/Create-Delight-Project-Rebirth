if (global.hasAllMods(['improvedmobs', 'ftbquests'])) {
  (() => {
    const ImprovedMobsCompat = Java.loadClass(
      'io.github.jasonsimpart.compat.improvedmobs.ImprovedMobsCompat'
    );
    const rankValueMap = {
      small: 1,
      medium: 3,
      large: 5,
      massive: 10,
      enormous: 15,
    };

    const rankValue = (rawValue) => {
      let value = rankValueMap[rawValue];
      if (value == null) {
        value = parseInt(rawValue, 10);
      }
      return isNaN(value) ? null : value;
    };

    FTBQuestsEvents.customReward((event) => {
      const player = event.player;
      const reward = event.reward;
      if (player == null || reward == null) {
        return;
      }

      const questId = String(reward.quest);
      let shouldReset = false;

      reward.tags.forEach((tag) => {
        const parts = tag.split('_');
        const kind = parts[0];
        const middle = parts[1];
        const end = parts[parts.length - 1];

        if (kind === 'rank' || kind === 'unrank') {
          const value = rankValue(end);
          if (value != null) {
            ImprovedMobsCompat.changeDifficulty(
              player,
              kind === 'rank' ? value : -value
            );
          }
        } else if (tag === 'change_rank_change_state') {
          const disabled = player.persistentData.getBoolean('disableRankChange');
          player.persistentData.putBoolean('disableRankChange', !disabled);
          player.tell(disabled ? '已开启难度变化！' : '已关闭难度变化！');
        }

        if (middle !== 'unrepeatable') {
          shouldReset = true;
        }
      });

      if (shouldReset && questId) {
        event.server.runCommandSilent(
          'execute as ' +
            player.getUUID() +
            ' run ftbquests change_progress @s reset ' +
            questId
        );
      }
    });
  })();
}
