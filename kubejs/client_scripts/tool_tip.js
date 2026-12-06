ItemEvents.modifyTooltips((e) => {
  clearAddShiftTooltip(e, [
    'dreadsteel:kit_default',
    'dreadsteel:kit_white',
    'dreadsteel:kit_black',
    'dreadsteel:kit_bronze',
    'createaddition:capacitor',
  ]);
  addShiftTooltip(e, [
    'ratatouille:frozen_block',
    'ratatouille:chocolate_mold_solid',
    'createdelightcore:black_chocolate_mold_solid',
    'createdelightcore:white_chocolate_mold_solid',
    'createdelightcore:ruby_chocolate_mold_solid',
    'ratatouille:melon_popsicle_mold_solid',
    'createdelightcore:empty_popsicle_mold_solid',
    'createdelightcore:chorus_fruit_popsicle_mold_solid',
    'createdelightcore:berry_popsicle_mold_solid',
    'createdelightcore:milk_popsicle_mold_solid',
    'createdelightcore:hamimelon_popsicle_mold_solid',
    'createdelightcore:lime_popsicle_mold_solid',
    'createdelightcore:kiwi_popsicle_mold_solid',
    'createdelightcore:green_tongue_mold_solid',
    'createdelightcore:tear_popsicle_mold_solid',
    'createdelightcore:big_popsicle_mold_solid',
    'createdelightcore:corn_popsicle_mold_solid',
    'ratatouille:mechanical_demolder',
    'create_enchantment_industry:printer',
    'createdieselgenerators:distillation_controller',
    'createmetallurgy:wolframite_ore',
    'alexscavesup:pure_darkness',
    'minecraft:echo_shard',
    'alexsmobsup:void_worm_eye',
    'minecraft:fire_charge',
    'alexscavesup:pure_darkness',
    'alexscavesup:immortal_embryo',
    'createdelightcore:dread_heart',
    'minecraft:soul_lantern',
    'alexscavesup:enigmatic_engine',
    'createdelightcore:dread_heart',
    'createdelightcore:prospector',
    'vintagedelight:cheese_curds',
    'bakeries:cream_cake',
    'bakeries:tiramisu',
    'bakeries:cake_roll',
    'createdelightcore:unactivated_crystalline_flower',
    'createdelightcore:fission_reactor',
    'eclipticseasons:growth_detector',
    'iceandfire:fire_lily',
    'iceandfire:frost_lily',
    'iceandfire:lightning_lily',
    'createdelightcore:fire_lily_cluster',
    'createdelightcore:frost_lily_cluster',
    'createdelightcore:lightning_lily_cluster',
    'createdelightcore:quality_absorber',
    'createdelightcore:life_matter_injector',
    'createdelightcore:life_matter',
    'createdelightcore:quality_harvest_calibrator_tier_1',
    'createdelightcore:quality_harvest_calibrator_tier_2',
    'createdelightcore:quality_harvest_calibrator_tier_3',
    'createdelightcore:quality_harvest_controller',
    'createdelightcore:life_matter_injector',
  ]);
  clearAddCtrlTooltip(e, []);
  addCtrlTooltip(e, [
    'createdelightcore:order_deliverer_item',
    'createdelightcore:contract_executor',
    'createdelightcore:mechanical_craft_encoder',
    'vintagedelight:cheese_mold',
    'createdelightcore:fuel_hotcream',
    'createdelightcore:blood_collection_device',
    'luncheonmeatsdelight:luncheon_meat_can',
    'luncheonmeatsdelight:can_shell_small_toast',
    'bakeries:mould_toast',
    'bakeries:mould_cheese_cocoa_toast',
    'bakeries:mould_pound_cake',
  ]);
  clearAddShiftCtrlTooltip(e, ['brewinandchewin:keg']);
});

ItemEvents.dynamicTooltips('createdelightcore:life_matter_source', (e) => {
  const item = e.item;
  if (item == null) return;
  let ok = false;
  try {
    ok = item.hasTag('createdelightcore:life_matter_sources');
  } catch (err) {
    ok = false;
  }
  if (ok) e.add(Text.translatable('tooltip.createdelight.life_matter_source'));
});

ItemEvents.modifyTooltips((e) => {
  e.add(
    'createdelightcore:sponsor_medal',
    Text.translatable('item.createdelightcore.sponsor_medal.desc')
  );
});
let tooltips = [
  [
    'alexscavesup:cave_map',
    '§l§4该物品已无实际用处，且不可按照显示的配方合成',
    '§l§4This item is no longer useful and cannot be crafted using the displayed recipe',
  ],
  [
    'alexsmobsup:shattered_dimensional_carver',
    '§4边界存在崩溃问题， 查看§4边境碎块§rJEI了解如何召唤瞻远者',
    "§4There is a crash issue with the BORDER. Please Check the §4Fragment of Border's§r JEI entry to learn how to summon the Farseer.",
  ],
  [
    'createdelightcore:debug_reload_tool',
    '蹲下右键重载server脚本， 站立右键重载client脚本',
    'Sneak and right-click to reload server scripts; stand and right-click to reload client scripts.',
  ],
  [
    'createdelightcore:debug_info_tool',
    '蹲下右键获取当前结构名称， 站立右键获取指向方块实体信息',
    'Sneak and right-click to get the current structure name; stand and right-click to get information about the targeted BlockEntity.',
  ],
  ['cosmopolitan:birch_cookie', '§9清除挖掘疲劳', '§9Clear Mining Fatigue'],
];
tooltips.forEach(([key, zh_cn, en_us]) => {
  // 添加 key
  ItemEvents.modifyTooltips((e) => {
    e.add(key, Text.translate(key));
  });

  // 添加简体中文本地化
  ClientEvents.lang('zh_cn', (e) => {
    e.add(key, zh_cn);
  });

  // 添加英文本地化
  ClientEvents.lang('en_us', (e) => {
    e.add(key, en_us);
  });
});
ItemEvents.modifyTooltips((e) => {
  // 磁铁
  e.add(
    'alexscavesup:block_of_azure_neodymium',
    Text.translate('tooltip.createdelight.magnetic_flux_density')
  );
  e.add(
    'alexscavesup:block_of_scarlet_neodymium',
    Text.translate('tooltip.createdelight.magnetic_flux_density')
  );
  e.add('alexscavesup:block_of_azure_neodymium', '§b 16');
  e.add('alexscavesup:block_of_scarlet_neodymium', '§b 16');
  // ATM卡
  e.modify('lightmanscurrency:atm_card', (tooltip) => {
    tooltip.removeLine(1);
  });
  // e.addAdvancedToAll((item, advanced, text) => {
  //     if (item.item instanceof $ModularItem && TetraUtil.itemHasEffect(item, "createdelightcore:charge")){
  //         let energy = item.nbt.getInt("energy")
  //         let maxEnergy = item.nbt.getInt("maxEnergy")
  //         text.add(`${energy}FE/${maxEnergy}FE`)
  //     }
  // })
});

// ItemEvents.modifyTooltips(e => {
//     allTrades.forEach(trade => {
//         e.addAdvanced(trade[0],(item, advanced, text) => {
//             if (!e.shift) {
//                 text.add(Component.translate("tooltip.createdelight.single_price", trade[1].toString()))
//             } else {
//                 text.add(Component.translate("tooltip.createdelight.total_price", MoneyUtil.convertBaseValueToString(trade[1] * item.count)))
//             }
//         })
//     })
// })
function getDifficultyTierName(tierIndex) {
  return Text.translatable(`difficulty.createdelight.tier.${tierIndex}`);
}
ItemEvents.dynamicTooltips('createdelightcore:sell_bin_price', (e) => {
  const item = e.item;
  if (item == null) return;
  if (!global.isAcceptableToSellBin(item)) return;

  let value = global.MoneyUtil.calculateFoodValue(item);
  if (!(value > 0)) return;
  if (!e.shift) {
    if (value < 1) {
      e.add(
        Component.translate(
          'tooltip.createdelight.single_price',
          (Math.round(value * 10) / 10).toString()
        ).append(global.MoneyUtil.convertBaseValueToString(-1))
      );
    } else {
      e.add(
        Component.translate(
          'tooltip.createdelight.single_price',
          global.MoneyUtil.convertBaseValueToString(value)
        )
      );
    }
  } else {
    if (value * item.count < 1) {
      e.add(
        Component.translate(
          'tooltip.createdelight.total_price',
          (Math.round(value * item.count * 10) / 10).toString()
        ).append(global.MoneyUtil.convertBaseValueToString(-1))
      );
    } else {
      e.add(
        Component.translate(
          'tooltip.createdelight.total_price',
          global.MoneyUtil.convertBaseValueToString(value * item.count)
        )
      );
    }
  }
});

// 序列装配物品的提示需要读物品数据组件，同样走 dynamicTooltips
ItemEvents.dynamicTooltips('createdelightcore:sequenced_assembly', (e) => {
  const item = e.item;
  if (item == null) return;
  let hit = false;
  try {
    hit =
      item.hasNBT() &&
      item.nbt.contains('SequencedAssembly') &&
      !(item.item instanceof global.CDClientJavaClasses.$SequencedAssemblyItem);
  } catch (err) {
    hit = false;
  }
  if (hit) e.add(Text.translatable('tooltip.createdelight.sequenced_assembly_explanation'));
});

ItemEvents.modifyTooltips((e) => {
  e.modify('createdelightcore:sell_bin', (tooltip) => {
    if (!cdCtrl()) {
      tooltip.insert(1, [Text.translatable('tooltip.createdelight.hold_ctrl_to_see_more_info')]);
    } else {
      tooltip.insert(1, [Text.translatable('tooltip.createdelight.hold_ctrl')]);
      tooltip.insert(2, [
        Text.translatable(
          'tooltip.createdelight.ctrl_sell_bin',
          global.MoneyUtil.convertBaseValueToString(1)
        ),
      ]);
    }
  });

  for (const key in global.difficultyLoots) {
    let element = global.difficultyLoots[key];
    element.forEach((val) => {
      let entitys = val.entity.split(':');
      if (!cdItemExists(key)) return;
      e.modify(key, (tooltip) => {
        tooltip.add([
          Text.translatable(
            'tooltip.createdelight.difficulty_loot',
            Text.translatable(`entity.${entitys[0]}.${entitys[1]}`),
            getDifficultyTierName(val.tier)
          ),
        ]);
      });
    });
  }
});
