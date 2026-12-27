// Matches legacy final behavior (CD-master-dev deffdafcb): murmur and cave
// centipede spawning are disabled through config/alexsmobsup.toml weights, not
// cancelled here, so the murmur kill quest remains completable.
if (global.hasMod('alexsmobsup')) {
  (() => {
    EntityEvents.spawned((event) => {
      const entity = event.entity;
      if (entity == null) {
        return;
      }

      if (entity.type == 'alexsmobsup:fly' && !event.level.isOverworld()) {
        event.cancel();
      }
    });
  })();
}
