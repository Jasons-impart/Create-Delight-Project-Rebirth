if (global.hasMod('butchercraft')) {
  ServerEvents.tags('item', (event) => {
    event.add('butchercraft:carcass', [
      '#butchercraft:big_carcass',
      '#butchercraft:small_carcass',
      'butchercraft:cow_head_item',
      'butchercraft:sheep_head_item',
      'butchercraft:pig_head_item',
      'butchercraft:chicken_head_item',
      'butchercraft:goat_head_item',
      'butchercraft:rabbit_salt_head_item',
      'butchercraft:rabbit_splotched_head_item',
      'butchercraft:rabbit_white_head_item',
      'butchercraft:rabbit_black_head_item',
      'butchercraft:rabbit_brown_head_item',
      'butchercraft:rabbit_gold_head_item',
    ]);

    event.add('butchercraft:rabbit_carcass/carcass', [
      'butchercraft:black_rabbit_carcass',
      'butchercraft:brown_rabbit_carcass',
      'butchercraft:white_rabbit_carcass',
      'butchercraft:splotched_rabbit_carcass',
      'butchercraft:gold_rabbit_carcass',
      'butchercraft:salt_rabbit_carcass',
    ]);

    event.add('butchercraft:big_carcass', [
      'butchercraft:cow_carcass',
      'butchercraft:sheep_carcass',
      'butchercraft:pig_carcass',
      'butchercraft:goat_carcass',
    ]);

    event.add('butchercraft:small_carcass', [
      'butchercraft:chicken_carcass',
      '#butchercraft:rabbit_carcass/carcass',
    ]);

    event.add('butchercraft:bunny_ears', [
      'butchercraft:black_bunny_ears',
      'butchercraft:brown_bunny_ears',
      'butchercraft:gold_bunny_ears',
      'butchercraft:salt_bunny_ears',
      'butchercraft:splotched_bunny_ears',
      'butchercraft:white_bunny_ears',
    ]);

    event.add('butchercraft:bunny_tails', [
      'butchercraft:black_bunny_tail',
      'butchercraft:brown_bunny_tail',
      'butchercraft:gold_bunny_tail',
      'butchercraft:salt_bunny_tail',
      'butchercraft:splotched_bunny_tail',
      'butchercraft:white_bunny_tail',
    ]);

    event.add('butchercraft:taxidermy', [
      'butchercraft:taxidermy_black_rabbit_item_block',
      'butchercraft:taxidermy_brown_rabbit_item_block',
      'butchercraft:taxidermy_chicken_item_block',
      'butchercraft:taxidermy_cow_item_block',
      'butchercraft:taxidermy_goat_item_block',
      'butchercraft:taxidermy_gold_rabbit_item_block',
      'butchercraft:taxidermy_pig_item_block',
      'butchercraft:taxidermy_salt_rabbit_item_block',
      'butchercraft:taxidermy_sheep_item_block',
      'butchercraft:taxidermy_splotched_rabbit_item_block',
      'butchercraft:taxidermy_white_rabbit_item_block',
    ]);
  });
}
