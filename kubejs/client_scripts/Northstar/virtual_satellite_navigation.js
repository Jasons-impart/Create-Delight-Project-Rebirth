// Read-only client mirror of the authoritative server satellite records.
NetworkEvents.dataReceived('createdelight_virtual_satellite_data', (event) => {
  let raw = null;
  try {
    raw = event.data.get('raw').getAsString();
  } catch (e) {
    raw = event.data.raw;
  }

  let player = event.player == null ? Client.player : event.player;
  if (player == null || raw == null) return;

  try {
    let parsed = JSON.parse(`${raw}`);
    player.persistentData.putString('createdelight_virtual_satellites', JSON.stringify(parsed));
  } catch (error) {
    console.error(`[Create Delight] Failed to receive virtual satellite data: ${error}`);
  }
});
