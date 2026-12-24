EntityEvents.spawned((e) => {
  // 苍蝇生成
  if (e.entity.type == 'alexsmobsup:fly') {
    if (e.level.dimension != 'minecraft:overworld') {
      e.cancel();
    }
  }
});
