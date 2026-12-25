if (global.hasMod('art_of_forging')) {
  ServerEvents.tags('item', (event) => {
    event.add('c:ingots/forged_steel', 'art_of_forging:forged_steel_ingot');
    event.add('c:ingots', 'art_of_forging:forged_steel_ingot');

    if (global.hasMod('vintageimprovements')) {
      event.add('vintageimprovements:curving_heads', 'art_of_forging:encoded_canister');
    }
  });
}
