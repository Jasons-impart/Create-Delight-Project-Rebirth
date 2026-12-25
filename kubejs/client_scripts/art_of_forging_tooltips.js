(() => {
  if (!global.hasMod('art_of_forging')) return;

  const shiftHint = (event, path) => {
    if (!event.shift) {
      event.add([Text.translatable('tooltip.createdelight.hold_shift_to_see_more_info')]);
    } else {
      event.add([
        Text.translatable('tooltip.createdelight.hold_shift'),
        Text.translatable(`tooltip.createdelight.shift_${path}`),
      ]);
    }
  };

  ItemEvents.modifyTooltips((event) => {
    // AoF 1.8.4 registers encoded_canister as a plain Item with no extra
    // hover lines, so keep the vanilla name/rarity lines and append only
    // the pack's dynamic shift hint instead of clearing the whole tooltip.
    event.modify('art_of_forging:encoded_canister', (tooltip) => {
      tooltip.dynamic('createdelightcore:art_of_forging/encoded_canister_shift');
    });

    [
      'devils_soul_gem',
      'eerie_shard',
      'heart_of_ender',
      'potent_mixture',
      'shards_of_malice',
      'fragment_of_eden',
      'dragon_soul',
      'soul_ember',
      'nano_insectoid',
    ].forEach((path) => {
      event.modify(`art_of_forging:${path}`, (tooltip) => {
        tooltip.dynamic(`createdelightcore:art_of_forging/${path}_shift`);
      });
    });
  });

  ItemEvents.dynamicTooltips('createdelightcore:art_of_forging/encoded_canister_shift', (event) =>
    shiftHint(event, 'encoded_canister')
  );

  [
    'devils_soul_gem',
    'eerie_shard',
    'heart_of_ender',
    'potent_mixture',
    'shards_of_malice',
    'fragment_of_eden',
    'dragon_soul',
    'soul_ember',
    'nano_insectoid',
  ].forEach((path) => {
    ItemEvents.dynamicTooltips(`createdelightcore:art_of_forging/${path}_shift`, (event) =>
      shiftHint(event, path)
    );
  });
})();
