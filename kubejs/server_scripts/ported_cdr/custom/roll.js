ServerEvents.recipes((e) => {
  /**
   *
   * @param {InputItem_} input
   * @param {OutputItem_} output
   */
  function cutting_roll(input, output) {
      if (!cd_item_ok(output)) return;
    e.recipes.create
      .cutting(Item.of(output, 3), input)
      .id(`createdelightcore:cutting/${output.split(':')[1]}_roll`);
    cutting(e, input, Item.of(output, 3));
  }
  /**
   *
   * @param {InputItem_} input
   * @param {OutputItem_} output
   */
  function sushi(input, output) {
    cd_deploy(output, ['createdelightcore:empty_riceball', input])
      .id(`createdelightcore:deploying/sushi/${output.split(':')[1]}`);
  }
  /**
   *
   * @param {InputItem_} input
   * @param {OutputItem_} output
   */
  function gunkan(input, output) {
    let iner = 'createdelightcore:incomplete_gunkan';
    e.recipes.create
      .sequenced_assembly(output, 'createdelightcore:empty_riceball', [
        cd_step_deploying(iner, iner, input),
        cd_step_deploying(iner, iner, 'minecraft:dried_kelp'),
      ])
      .transitionalItem(iner)
      .loops(1)
      .id(`createdelightcore:sequenced_assembly/gunkan/${output.split(':')[1]}`);
  }
  /**
   *
   * @param {InputItem_} input
   * @param {OutputItem_} output
   */
  function nigiri(input, output) {
      if (!cd_item_ok(String(output).split(' ').pop())) return;
    let iner = 'createdelightcore:incomplete_nigiri';
    e.recipes.create
      .sequenced_assembly(output, 'createdelightcore:empty_riceball', [
        cd_step_deploying(iner, iner, input),
        cd_step_deploying(iner, iner, 'minecraft:dried_kelp'),
      ])
      .transitionalItem(iner)
      .loops(1)
      .id(`createdelightcore:sequenced_assembly/nigiri/${output.split(':')[1]}`);
  }
  /**
   *
   * @param {InputItem_} ingredient
   * @param {OutputItem_} output
   */
  function hosomaki(ingredient, output) {
      if (!cd_item_ok(String(output).split(' ').pop())) return;
    let iner = 'createdelightcore:incomplete_hosomaki';
    e.recipes.create
      .sequenced_assembly(output, 'minecraft:dried_kelp', [
        cd_step_deploying(iner, iner, ingredient),
        cd_step_filling(iner, iner, 'northeast_china_delight:soy_sauce', 250),
        cd_step_deploying(iner, iner, 'createdelightcore:empty_riceball'),
      ])
      .transitionalItem(iner)
      .loops(1)
      .id(`createdelightcore:sequenced_assembly/hosomaki/${output.split(':')[1]}`);
  }
  /**
   *
   * @param {InputItem_} ingredients
   * @param {OutputItem_} output
   */
  function futomaki(ingredients, output) {
      if (!cd_item_ok(String(output).split(' ').pop())) return;
    let iner = 'createdelightcore:incomplete_futomaki';
    let recipes = [];
    ingredients.forEach((ingredient) => {
      recipes.push(cd_step_deploying(iner, iner, ingredient));
    });
    recipes.push(
      cd_step_filling(iner, iner, 'northeast_china_delight:soy_sauce', 250)
    );
    recipes.push(cd_step_deploying(iner, iner, 'createdelightcore:empty_riceball'));
    recipes.push(cd_step_deploying(iner, iner, 'createdelightcore:empty_riceball'));
    // recipes.push(cd_step_deploying(iner, iner, base))
    e.recipes.create
      .sequenced_assembly(output, 'minecraft:dried_kelp', recipes)
      .transitionalItem(iner)
      .loops(1)
      .id(`createdelightcore:sequenced_assembly/futomaki/${output.split(':')[1]}`);
  }

  e.replaceInput({}, 'farmersdelight:cooked_rice', 'createdelightcore:empty_riceball');
  e.recipes.kubejs
    .shapeless('createdelightcore:empty_riceball', 'farmersdelight:cooked_rice')
    .replaceIngredient({ item: 'farmersdelight:cooked_rice' }, 'minecraft:bowl')
    .id('createdelightcore:empty_riceball_from_cooked_rice');
  e.recipes.kubejs
    .shapeless('farmersdelight:cooked_rice', ['createdelightcore:empty_riceball', 'minecraft:bowl'])
    .id('createdelightcore:cooked_rice_from_empty_riceball');
  e.recipes.minecraft
    .smoking(Item.of('createdelightcore:empty_riceball'), 'farmersdelight:rice')
    .id('createdelightcore:empty_riceball_from_rice');

  cutting_roll('culturaldelights:midori_roll', 'culturaldelights:midori_roll_slice');
  cutting_roll('culturaldelights:chicken_roll', 'culturaldelights:chicken_roll_slice');
  cutting_roll('farmersdelight:kelp_roll', 'farmersdelight:kelp_roll_slice');
  cutting_roll(
    'silentsdelight:sculk_sensor_tendril_roll',
    'silentsdelight:sculk_sensor_tendril_roll_slice'
  );
  cutting_roll('oceanic_delight:sea_pickle_roll', 'oceanic_delight:sea_pickle_roll_slice');
  cutting_roll('youkaishomecoming:tekka_maki', 'youkaishomecoming:tekka_maki_slice');
  cutting_roll('youkaishomecoming:kappa_maki', 'youkaishomecoming:kappa_maki_slice');
  cutting_roll('youkaishomecoming:shinnko_maki', 'youkaishomecoming:shinnko_maki_slice');
  cutting_roll('youkaishomecoming:salmon_futomaki', 'youkaishomecoming:salmon_futomaki_slice');
  cutting_roll('youkaishomecoming:egg_futomaki', 'youkaishomecoming:egg_futomaki_slice');
  cutting_roll('youkaishomecoming:rainbow_futomaki', 'youkaishomecoming:rainbow_futomaki_slice');
  cutting_roll('alexscavesup:deep_sea_sushi_roll', 'createdelightcore:deep_sea_sushi_roll_slice');
  cutting_roll('youkaishomecoming:california_roll', 'youkaishomecoming:california_roll_slice');
  cutting_roll('youkaishomecoming:volcano_roll', 'youkaishomecoming:volcano_roll_slice');
  cutting_roll(
    'youkaishomecoming:roe_california_roll',
    'youkaishomecoming:roe_california_roll_slice'
  );
  cutting_roll('youkaishomecoming:salmon_lover_roll', 'youkaishomecoming:salmon_lover_roll_slice');
  cutting_roll('youkaishomecoming:rainbow_roll', 'youkaishomecoming:rainbow_roll_slice');

  sushi('crabbersdelight:pufferfish_slice', '2x culturaldelights:pufferfish_roll');
  sushi('crabbersdelight:cooked_pufferfish_slice', '2x createdelightcore:fugu_roll');
  sushi('farmersdelight:salmon_slice', '2x farmersdelight:salmon_roll');
  sushi('farmersdelight:cod_slice', '2x farmersdelight:cod_roll');
  sushi('#c:raw_clam', '2x collectorsreap:clam_roll');
  sushi('cavesdelight:raw_trilocaris_slice', '2x cavesdelight:trilocaris_roll');
  sushi('#c:raw_fishes/tuna', '2x youkaishomecoming:tuna_nigiri');
  sushi('youkaishomecoming:otoro', '2x youkaishomecoming:otoro_nigiri');
  sushi('#c:tropical', '2x culturaldelights:tropical_roll');
  sushi('#createdelightcore:raw_radgill', '2x createdelightcore:radgill_sushi');

  gunkan('collectorsreap:uni', '2x collectorsreap:uni_roll');
  gunkan('#c:roe', '2x youkaishomecoming:tobiko_gunkan');
  gunkan('minecraft:seagrass', '2x youkaishomecoming:seagrass_gunkan');
  gunkan('youkaishomecoming:nattou', '2x youkaishomecoming:nattou_gunkan');

  nigiri('youkaishomecoming:kabayaki', '2x youkaishomecoming:lorelei_nigiri');
  nigiri('youkaishomecoming:tamagoyaki', '2x youkaishomecoming:egg_nigiri');
  nigiri('#oceanic_delight:squid_tentacles', '2x culturaldelights:calamari_roll');
  nigiri('youkaishomecoming:flesh', '2x youkaishomecoming:flesh_roll');
  nigiri('#c:shrimps', '2x oceanic_delight:shrimp_roll');
  nigiri('#cavesdelight:slam', '2x cavesdelight:musubi');

  hosomaki('minecraft:carrot', 'farmersdelight:kelp_roll');
  hosomaki('silentsdelight:sculk_sensor_tendril', 'silentsdelight:sculk_sensor_tendril_roll');
  hosomaki('#c:raw_fishes/tuna', 'youkaishomecoming:tekka_maki');
  hosomaki('youkaishomecoming:cucumber_slice', 'youkaishomecoming:kappa_maki');
  hosomaki('minecraft:beetroot', 'youkaishomecoming:shinnko_maki');

  futomaki(
    [
      'culturaldelights:cut_avocado',
      'culturaldelights:cut_avocado',
      'youkaishomecoming:cucumber_slice',
      'youkaishomecoming:cucumber_slice',
    ],
    'culturaldelights:midori_roll'
  );
  futomaki(
    [
      '#c:cooked_chicken',
      '#c:cooked_chicken',
      ['minecraft:beetroot', 'minecraft:carrot'],
      ['minecraft:beetroot', 'minecraft:carrot'],
    ],
    'culturaldelights:chicken_roll'
  );
  futomaki(
    [
      '#c:sea_pickles',
      '#c:sea_pickles',
      '#oceanic_delight:squid_tentacles',
      '#oceanic_delight:squid_tentacles',
    ],
    'oceanic_delight:sea_pickle_roll'
  );
  futomaki(
    [
      '#c:raw_fishes/salmon',
      'youkaishomecoming:imitation_crab',
      ['minecraft:beetroot', 'minecraft:carrot'],
      'youkaishomecoming:cucumber_slice',
    ],
    'youkaishomecoming:salmon_futomaki'
  );
  futomaki(
    [
      'youkaishomecoming:tamagoyaki_slice',
      'youkaishomecoming:tamagoyaki_slice',
      'youkaishomecoming:tamagoyaki_slice',
    ],
    'youkaishomecoming:egg_futomaki'
  );
  futomaki(
    [
      'youkaishomecoming:imitation_crab',
      '#c:raw_fishes/salmon',
      ['minecraft:beetroot', 'minecraft:carrot'],
      'youkaishomecoming:tamagoyaki_slice',
      'youkaishomecoming:cucumber_slice',
    ],
    'youkaishomecoming:rainbow_futomaki'
  );
  futomaki(
    [
      'alexscavesup:tripodfish',
      'alexscavesup:sea_pig',
      'alexscavesup:lanternfish',
      'youkaishomecoming:cucumber_slice',
    ],
    'alexscavesup:deep_sea_sushi_roll'
  );
  {
    let iner = 'createdelightcore:incomplete_california';
    e.recipes.create
      .sequenced_assembly('youkaishomecoming:california_roll', 'createdelightcore:empty_riceball', [
        cd_step_deploying(iner, iner, 'createdelightcore:empty_riceball'),
        cd_step_deploying(iner, iner, 'minecraft:dried_kelp'),
        cd_step_filling(iner, iner, 'create_bic_bit:mayonnaise', 250),
        cd_step_deploying(iner, iner, 'youkaishomecoming:imitation_crab'),
        cd_step_deploying(iner, iner, 'youkaishomecoming:tamagoyaki_slice'),
        cd_step_deploying(iner, iner, 'youkaishomecoming:cucumber_slice'),
      ])
      .transitionalItem(iner)
      .loops(1)
      .id('createdelightcore:sequenced_assembly/california_roll');
  }
  cd_deploy('youkaishomecoming:roe_california_roll', [
      'youkaishomecoming:california_roll',
      '#c:roe',
    ])
    .id('createdelightcore:deploying/roe_california_roll');
  {
    let iner = 'youkaishomecoming:california_roll';
    e.recipes.create
      .sequenced_assembly('youkaishomecoming:volcano_roll', iner, [
        cd_step_filling(iner, iner, 'northeast_china_delight:soy_sauce', 250),
        cd_step_deploying(iner, iner, '#c:raw_fishes/tuna'),
        cd_step_deploying(iner, iner, 'youkaishomecoming:otoro'),
        cd_step_deploying(iner, iner, '#c:raw_fishes/tuna'),
      ])
      .transitionalItem(iner)
      .loops(1)
      .id('createdelightcore:sequenced_assembly/volcano_roll');
  }
  {
    let iner = 'youkaishomecoming:roe_california_roll';
    e.recipes.create
      .sequenced_assembly('youkaishomecoming:rainbow_roll', iner, [
        cd_step_deploying(iner, iner, '#c:raw_fishes/tuna'),
        cd_step_deploying(iner, iner, '#c:raw_fishes/salmon'),
        cd_step_deploying(iner, iner, '#c:raw_fishes/cod'),
      ])
      .transitionalItem(iner)
      .loops(1)
      .id('createdelightcore:sequenced_assembly/rainbow_roll');
  }
  {
    let iner = 'youkaishomecoming:roe_california_roll';
    e.recipes.create
      .sequenced_assembly('youkaishomecoming:salmon_lover_roll', iner, [
        cd_step_deploying(iner, iner, '#c:raw_fishes/salmon'),
        cd_step_deploying(iner, iner, '#c:raw_fishes/salmon'),
        cd_step_deploying(iner, iner, '#c:raw_fishes/salmon'),
      ])
      .transitionalItem(iner)
      .loops(1)
      .id('createdelightcore:sequenced_assembly/salmon_lover_roll');
  }
});
