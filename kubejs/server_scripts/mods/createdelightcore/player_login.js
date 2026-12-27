if (global.hasMod('createdelightcore')) {
  (() => {
    const KubeJSPaths = Java.loadClass('dev.latvian.mods.kubejs.KubeJSPaths');

    PlayerEvents.loggedIn((event) => {
      const player = event.player;
      if (player == null) {
        return;
      }
      if (player.persistentData.getBoolean('notFirstLogin')) {
        return;
      }

      player.give(Item.of('ftbquests:book'));
      player.persistentData.putBoolean('notFirstLogin', true);

      if (!global.hasMod('ftbranks')) {
        return;
      }

      let donateList = null;
      try {
        donateList = JsonIO.read(KubeJSPaths.GAMEDIR.resolve('donate_list.json'));
      } catch (error) {
        donateList = null;
      }
      if (donateList == null) {
        return;
      }

      const name = player.name.getString();
      const title = donateList.get(name);
      if (title == null) {
        return;
      }

      const lowerName = name.toLowerCase();
      event.server.runCommandSilent('ftbranks create ' + name);
      event.server.runCommandSilent('ftbranks add ' + name + ' ' + lowerName);
      event.server.runCommandSilent(
        'ftbranks node add ' + lowerName + ' ftbranks.name_format [' + title + ']{name}'
      );
    });
  })();
}
