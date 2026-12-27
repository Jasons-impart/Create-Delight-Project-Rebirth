(() => {
  if (!global.hasMod('tetra')) return;

  const HoloGui = Java.loadClass('se.mickelus.tetra.items.modular.impl.holo.gui.HoloGui');

  NetworkEvents.dataReceived('openholo', () => {
    Client.execute(() => {
      const gui = HoloGui.getInstance();
      Client.setScreen(gui);
      gui.onShow();
    });
  });
})();
