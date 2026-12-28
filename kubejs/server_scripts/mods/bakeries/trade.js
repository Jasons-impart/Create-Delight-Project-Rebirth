if (global.hasAllMods(['bakeries', 'createdelightcore', 'morejs'])) {
  MoreJS.villagerTrades((event) => {
    replace_villager_trades(
      event,
      'bakeries:pistrinamaster',
      [
        [['8x createdelightcore:copper_coin'], '2x vintagedelight:salt_dust'],
        [['4x createdelightcore:copper_coin'], '2x bakeries:flour'],
        [['4x createdelightcore:copper_coin'], '2x createdelightcore:corn_flour'],
      ],
      1
    );
    replace_villager_trades(
      event,
      'bakeries:pistrinamaster',
      [
        [['6x createdelightcore:copper_coin'], 'bakeries:bottle_yeast'],
        [['8x createdelightcore:copper_coin'], 'createdelightcore:dry_yeast'],
      ],
      2
    );

    const level3Trades = [
      [['4x createdelightcore:butter'], '2x createdelightcore:copper_coin'],
      [['4x bakeries:brown_sugar_cube'], 'createdelightcore:copper_coin'],
    ];

    if (global.hasMod('cosmopolitan') && global.itemExists('cosmopolitan:cream')) {
      level3Trades.push([['cosmopolitan:cream'], 'createdelightcore:copper_coin']);
    }

    level3Trades.push(
      [['bakeries:foamed_cream'], 'createdelightcore:copper_coin'],
      [['bakeries:sweet_dough'], '2x createdelightcore:copper_coin'],
      [['bakeries:round_bread_dough'], '3x createdelightcore:copper_coin'],
      [['bakeries:baguette_dough'], '3x createdelightcore:copper_coin'],
      [['bakeries:croissant_dough'], '3x createdelightcore:copper_coin']
    );

    replace_villager_trades(event, 'bakeries:pistrinamaster', level3Trades, 3);
  });
}
