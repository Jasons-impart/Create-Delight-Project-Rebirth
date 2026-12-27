(() => {
  if (!global.hasMod('tetra')) return;

  ServerEvents.commandRegistry((event) => {
    const { commands: Commands } = event;

    event.register(
      Commands.literal('openholo')
        .requires((source) => source.hasPermission(0))
        .executes((ctx) => {
          const player = ctx.source.player;
          if (!player) return 0;
          if (player.inventory.count('tetra:holo') <= 0) return 0;
          player.sendData('openholo', {});
          return 1;
        })
    );
  });
})();
