StartupEvents.registry('fluid', (e) => {
  /**
   *
   * @param {string} id
   * @param {dev.latvian.mods.rhino.mod.util.color.Color_} color
   * @param {boolean} [isThin] 默认为true
   * @param {boolean} [hasBlock] 默认为true
   * @param {boolean} [hasBucket] 默认为true
   * @returns
   */
  // CDC 2.0.0.7 已自带同名流体时直接跳过，避免 "Adding duplicate key" 崩档
  let cdEmptyFluid = function () {
    let stub = {};
    let noop = function () {
      return stub;
    };
    [
      'thinTexture',
      'thickTexture',
      'noBlock',
      'noBucket',
      'bucketColor',
      'translationKey',
      'flowingTexture',
      'stillTexture',
      'tag',
      'displayName',
      'temperature',
      'viscosity',
      'rarity',
      'color',
      'bucketTexture',
    ].forEach(function (name) {
      stub[name] = noop;
    });
    return stub;
  };

  let simpleFluid = function (id, color, isThin, hasBlock, hasBucket) {
    if (global.cdRegistryAnyExists(id) || global.fluidExists(id)) return cdEmptyFluid();
    let ret = global.cdSafeCreate(e, id);
    isThin = isThin == null ? true : isThin;
    hasBlock = hasBlock == null ? true : hasBlock;
    hasBucket = hasBucket == null ? true : hasBucket;

    try {
      if (isThin) ret.thinTexture(color);
      else ret.thickTexture(color);
    } catch (err) {
      console.warn('[CDPort] fluid texture skip: ' + id);
    }
    if (!hasBlock) ret.noBlock();
    else ret.translationKey('block.createdelight.' + id.split(':')[1]);
    if (!hasBucket) ret.noBucket();
    else {
      try {
        ret.bucketColor(color);
      } catch (err) {}
      ret.translationKey('item.createdelight.' + id.split(':')[1] + '_bucket');
    }
    ret.translationKey('fluid.createdelight.' + id.split(':')[1]);
    return ret;
  };
  /**
   *
   * @param {string} id
   * @param {boolean} [hasBlock] 默认为true
   * @param {boolean} [hasBucket] 默认为true
   * @param {ResourceLocation_} resourcelocation 默认存放在createdelight/asset/fluid/id下,且必须为still及flowing两个
   * @returns
   */
  let textureFluid = function (id, hasBlock, hasBucket, resourcelocation) {
    if (global.cdRegistryAnyExists(id) || global.fluidExists(id)) return cdEmptyFluid();
    let ret = global.cdSafeCreate(e, id);
    hasBlock = hasBlock == null ? true : hasBlock;
    hasBucket = hasBucket == null ? true : hasBucket;
    resourcelocation =
      resourcelocation == null ? `createdelightcore:fluid/${id.split(':')[1]}` : resourcelocation;

    if (!hasBlock) ret.noBlock();
    else ret.translationKey('block.createdelight.' + id.split(':')[1]);
    ret.flowingTexture(resourcelocation + '/flowing');
    if (!hasBucket) ret.noBucket();
    else {
      ret.translationKey('item.createdelight.' + id.split(':')[1] + '_bucket');
    }
    ret.translationKey('fluid.createdelight.' + id.split(':')[1]);
    ret.stillTexture(resourcelocation + '/still');
    return ret;
  };

  simpleFluid('createdelightcore:fuel_mixtures', 0x8470ff);
  simpleFluid('createdelightcore:light_crude_oil', 0x8b7e66);
  simpleFluid('createdelightcore:ethylene_fluid', 0xe6e6fa);
  simpleFluid('createdelightcore:malice_solution', 0x33e6ef, false);
  simpleFluid('createdelightcore:sky_solution', 0x494949, false);
  simpleFluid('createdelightcore:spent_liquor', 0x99ffcd);
  simpleFluid('createdelightcore:paper_pulp', 0xf0ffff);
  simpleFluid('createdelightcore:unfermented_paper_pulp', 0xf0ffff, false);
  simpleFluid('createdelightcore:nut_milk', 0xf5e7c2, true, false).tag('c:milk');
  //simpleFluid("createdelightcore:dragon_breath_soda", 0xdb9bc3, true, false, false)
  simpleFluid('createdelightcore:vinegar', 0x570000, true, false);
  simpleFluid('createdelightcore:radon', 0xa0ffda, true, false);
  simpleFluid('createdelightcore:yeast', 0x9b897e, false);
  simpleFluid('createdelightcore:ancient_coffee', 0x58321e, true, false, false);
  simpleFluid('createdelightcore:torchflower_tea', 0xf3b727, true, false, false);
  simpleFluid('createdelightcore:cherry_petal_tea', 0xf28bc8, true, false, false);
  simpleFluid('createdelightcore:pitcher_plant_tea', 0x8af2c9, true, false, false);
  simpleFluid('createdelightcore:fiddlehead_tea', 0x44451b, true, false, false);
  simpleFluid('createdelightcore:scarlet_tea', 0x82332a, true, false, false);
  simpleFluid('createdelightcore:lemon_black_tea', 0x64352a, true, false, false);
  simpleFluid('createdelightcore:tea_mocha', 0x815026, true, false, false);
  simpleFluid('createdelightcore:saidi_tea', 0xb02f2f, true, false, false);
  simpleFluid('createdelightcore:cornflower_tea', 0xa97549, true, false, false);
  simpleFluid('createdelightcore:sakura_honey_tea', 0xe497a8, true, false, false);
  simpleFluid('createdelightcore:genmai_tea', 0xb8a32f, true, false, false);
  simpleFluid('createdelightcore:green_water', 0x79ad5c, true, false, false);
  simpleFluid('createdelightcore:white_tea', 0xdbcfaa, true, false, false);
  simpleFluid('createdelightcore:soya_milk', 0xfef9c1, true, true, true).tag('c:milk');
  simpleFluid('createdelightcore:spring_soda', 0x7fe3b3, true, false, false);
  simpleFluid('createdelightcore:summer_cordial', 0xf4b12e, true, false, false);
  simpleFluid('createdelightcore:autumn_tea', 0xf46d44, true, false, false);
  simpleFluid('createdelightcore:winter_glogg', 0xa9275e, true, false, false);
  simpleFluid('createdelightcore:chorus_sauce', 0xc357c2, false, false, false);
  simpleFluid('createdelightcore:cryo_fuel', 0x87cefa);
  simpleFluid('createdelightcore:green_soylent', 0xa5c266);
  textureFluid('createdelightcore:radpop_fluid');
  textureFluid('createdelightcore:lubricating_oil');
  textureFluid('createdelightcore:ice_lubricating_oil');
  textureFluid('createdelightcore:cake_batter');
  textureFluid('createdelightcore:blaze_cake_batter');
  textureFluid('createdelightcore:frost_cake_batter');
  textureFluid('createdelightcore:experience_cake_batter');
  textureFluid('createdelightcore:red_velvet_cake_batter');
  textureFluid('createdelightcore:egg_yolk');
  textureFluid('createdelightcore:artificial_egg_yolk');
  textureFluid('createdelightcore:egg_tart_fluid');
  textureFluid('createdelightcore:filling', false, false);

  let bloods = ['fire_dragon', 'ice_dragon', 'lightning_dragon', 'end_dragon'];
  bloods.forEach((blood) => {
    textureFluid(`createdelightcore:${blood}_blood`).tag('c:bloods');
  });

  let vinery_fluid_list = [
    ['apple_juice', 0xeed4a7],
    ['mead', 0xeac88a],
    ['apple_cider', 0x9c6140],
    ['apple_wine', 0xd6d375],
    ['mellohi_wine', 0xc3e1b7],
    ['glowing_wine', 0xfcd263],
    ['solaris_wine', 0xb68346],
    ['noir_wine', 0x443672],
    ['red_wine', 0xdf7f8b],
    ['strad_wine', 0x173443],
    ['cherry_wine', 0x7d100f],
    ['cristel_wine', 0xeb7c7c],
    ['creepers_crush', 0xc5e755, false],
    ['kelp_cider', 0x4af6a8],
    ['lilitu_wine', 0x5c151a],
    ['jo_special_mixture', 0xbe0e22],
    ['eiswein', 0x82d7fc],
    ['aegis_wine', 0xb96f47],
    ['bolvar_wine', 0xe35e5e],
    ['chorus_wine', 0xaf1fbf],
    ['villagers_fright', 0x8f96ae],
    ['clark_wine', 0x696969],
    ['magnetic_wine', 0xfc8f72],
    ['stal_wine', 0xb71818],
    ['chenet_wine', 0x551625],
    ['bottle_mojang_noir', 0x7d6d7d],
    ['jellie_wine', 0xb24571],
    ['blazewine_pinot', 0xe5272c],
    ['netherite_nectar', 0x650627],
    ['ghastly_grenache', 0x16605a],
    ['lava_fizz', 0xc42200],
    ['nether_fizz', 0x915a8f],
  ].forEach((list) => {
    simpleFluid(`createdelightcore:${list[0]}`, list[1], list[2], false, false);
  });
  //咖啡流体
  let coffee_fluid = [
    ['espresso', 0x8d5528],
    ['americano', 0x53443d],
    ['ristretto', 0x572e18],
    ['latte', 0xe2ad78],
    ['affogato', 0xf2d2ba],
    ['con_panna', 0x864f26],
    ['cappuccino', 0xba894b],
    ['macchiato', 0x9b5f32],
    ['mocha', 0x975b21],
  ];
  coffee_fluid.forEach((fluid) => {
    global
      .cdSafeCreate(e, `createdelightcore:${fluid[0]}_fluid`)
      .noBlock()
      .noBucket()
      .translationKey(`fluid.createdelight.${fluid[0]}_fluid`);
  });
});
