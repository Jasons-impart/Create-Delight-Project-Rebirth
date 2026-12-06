ServerEvents.recipes((event) => {
  const { kubejs, vintageimprovements, create, minecraft, createmetallurgy } = event.recipes;

  // 聚能石英玻璃
  create
    .mixing(Item.of('ae2:quartz_vibrant_glass', 4), [
      '4x ae2:quartz_glass',
      '#c:dusts/glowstone',
    ])
    .id('createdelightcore:quartz_vibrant_glass');

  // 石英玻璃
  create
    .mixing('4x ae2:quartz_glass', ['4x #c:glass', '#c:dusts/certus_quartz'])
    .id('createdelightcore:quartz_glass');

  // 熵变机械臂
  create
    .sequenced_assembly('ae2:entropy_manipulator', '#c:rods/iron', [
      cd_deploy('createdelightcore:incomplete_entropy_manipulator', [
        'createdelightcore:incomplete_entropy_manipulator',
        'ae2:energy_cell',
      ]),
      cd_deploy('createdelightcore:incomplete_entropy_manipulator', [
        'createdelightcore:incomplete_entropy_manipulator',
        'ae2:engineering_processor',
      ]),
      cd_deploy('createdelightcore:incomplete_entropy_manipulator', [
        'createdelightcore:incomplete_entropy_manipulator',
        'ae2:fluix_crystal',
      ]),
      // vintageimprovements.polishing("createdelightcore:incomplete_entropy_manipulator", "createdelightcore:incomplete_entropy_manipulator"),
      createmetallurgy.grinding(
        'createdelightcore:incomplete_entropy_manipulator',
        'createdelightcore:incomplete_entropy_manipulator'
      ),
    ])
    .transitionalItem('createdelightcore:incomplete_entropy_manipulator')
    .loops(1)
    .id('createdelightcore:entropy_manipulator');
  event.remove({ id: 'ae2:tools/misctools_entropy_manipulator' });

  // 充能手杖
  create
    .sequenced_assembly('ae2:charged_staff', '#c:rods/iron', [
      cd_deploy('createdelightcore:incomplete_charged_staff', [
        'createdelightcore:incomplete_charged_staff',
        'ae2:charged_certus_quartz_crystal',
      ]),
      // vintageimprovements.polishing("createdelightcore:incomplete_charged_staff", "createdelightcore:incomplete_charged_staff"),
      createmetallurgy.grinding(
        'createdelightcore:incomplete_charged_staff',
        'createdelightcore:incomplete_charged_staff'
      ),
    ])
    .transitionalItem('createdelightcore:incomplete_charged_staff')
    .loops(1)
    .id('createdelightcore:charged_staff');
  event.remove({ id: 'ae2:tools/misctools_charged_staff' });

  // 陨石罗盘
  kubejs
    .shapeless('ae2:meteorite_compass', [
      '#c:plates/copper',
      'minecraft:baked_potato',
      '#c:plates/zinc',
      '#minecraft:compasses',
    ])
    .keepIngredient('#c:plates/copper')
    .keepIngredient('#c:plates/zinc')
    .keepIngredient('minecraft:baked_potato');

  // AE指南
  kubejs
    .shapeless('ae2:guide', [
      '#c:plates/copper',
      'minecraft:baked_potato',
      '#c:plates/zinc',
      'minecraft:book',
    ])
    .keepIngredient('#c:plates/copper')
    .keepIngredient('#c:plates/zinc')
    .keepIngredient('minecraft:baked_potato');

  // 充能石英火把
  kubejs.shaped('4x ae2:quartz_fixture', ['A', 'B'], {
    A: 'ae2:charged_certus_quartz_crystal',
    B: 'ae2:cable_anchor',
  });
  event.remove({ id: 'ae2:decorative/quartz_fixture_from_anchors' });

  // 杀mega部分
  event.remove({ output: 'megacells:mega_interface' });
  event.remove({ output: 'megacells:mega_pattern_provider' });

  // 鱼大嘿嘿
  const fishbigCent = centrifugation(event, 'extendedae:fishbig', 'minecraft:pufferfish');
    if (fishbigCent) fishbigCent.id('createdelightcore:fishbig');

  // 大宗存储组件
  event.replaceInput(
    { id: 'megacells:crafting/bulk_cell_component' },
    'megacells:cell_component_1m',
    'functionalstorage:copper_upgrade'
  );
  event.replaceInput(
    { id: 'megacells:crafting/bulk_cell_component' },
    'ae2:spatial_cell_component_2',
    'functionalstorage:copper_upgrade'
  );

  // 大宗元件
  kubejs.shapeless('megacells:bulk_item_cell', [
    'megacells:bulk_cell_component',
    'megacells:mega_item_cell_housing',
  ]);

  // 基础卡
  kubejs.shaped('ae2:basic_card', ['ABB', 'CDB', 'ABB'], {
    A: '#c:ingots/gold',
    B: '#c:plates/iron',
    C: '#c:dusts/redstone',
    D: 'ae2:calculation_processor',
  });
  create
    .sequenced_assembly(Item.of('ae2:basic_card', 8), 'ae2:calculation_processor', [
      cd_deploy('createdelightcore:incomplete_basic_card', [
        'createdelightcore:incomplete_basic_card',
        '#c:ingots/gold',
      ]),
      cd_deploy('createdelightcore:incomplete_basic_card', [
        'createdelightcore:incomplete_basic_card',
        '#c:ingots/steel',
      ]),
      cd_deploy('createdelightcore:incomplete_basic_card', [
        'createdelightcore:incomplete_basic_card',
        '#c:dusts/redstone',
      ]),
      vintageimprovements.laser_cutting('createdelightcore:incomplete_basic_card', 'createdelightcore:incomplete_basic_card'),
    ])
    .transitionalItem('createdelightcore:incomplete_basic_card')
    .loops(1)
    .id('createdelightcore:basic_card_1');
  event.remove({ id: 'ae2:materials/basiccard' });

  // 高级卡
  kubejs.shaped('ae2:advanced_card', ['ABB', 'CDB', 'ABB'], {
    A: '#c:gems/diamond',
    B: '#c:plates/iron',
    C: '#c:dusts/redstone',
    D: 'ae2:calculation_processor',
  });
  create
    .sequenced_assembly(Item.of('ae2:advanced_card', 8), 'ae2:calculation_processor', [
      cd_deploy('createdelightcore:incomplete_basic_card', [
        'createdelightcore:incomplete_basic_card',
        '#c:gems/diamond',
      ]),
      cd_deploy('createdelightcore:incomplete_advanced_card', [
        'createdelightcore:incomplete_advanced_card',
        '#c:ingots/steel',
      ]),
      cd_deploy('createdelightcore:incomplete_advanced_card', [
        'createdelightcore:incomplete_advanced_card',
        '#c:dusts/redstone',
      ]),
      vintageimprovements.laser_cutting('createdelightcore:incomplete_advanced_card', 'createdelightcore:incomplete_advanced_card'),
    ])
    .transitionalItem('createdelightcore:incomplete_advanced_card')
    .loops(1)
    .id('createdelightcore:advanced_card_1');
  event.remove({ id: 'ae2:materials/advancedcard' });

  // 样板
  event.remove({ id: 'ae2:network/crafting/patterns_blank' });
  create
    .sequenced_assembly('4x ae2:blank_pattern', '#c:plates/iron', [
      cd_deploy('createdelightcore:incomplete_blank_pattern', [
        'createdelightcore:incomplete_blank_pattern',
        '#createdelightcore:quartz_vibrant_glass',
      ]),
      cd_deploy('createdelightcore:incomplete_blank_pattern', [
        'createdelightcore:incomplete_blank_pattern',
        'ae2:certus_quartz_crystal',
      ]),
      vintageimprovements
        .curving(
          'createdelightcore:incomplete_blank_pattern',
          'createdelightcore:incomplete_blank_pattern'
        ),
    ])
    .transitionalItem('createdelightcore:incomplete_blank_pattern')
    .loops(1)
    .id('createdelightcore:blank_pattern_1');
  create
    .sequenced_assembly('4x ae2:blank_pattern', '#c:plates/iron', [
      cd_deploy('createdelightcore:incomplete_blank_pattern', [
        'createdelightcore:incomplete_blank_pattern',
        '#c:dusts/glowstone',
      ]),
      cd_deploy('createdelightcore:incomplete_blank_pattern', [
        'createdelightcore:incomplete_blank_pattern',
        '#createdelightcore:quartz_glass',
      ]),
      cd_deploy('createdelightcore:incomplete_blank_pattern', [
        'createdelightcore:incomplete_blank_pattern',
        'ae2:certus_quartz_crystal',
      ]),
      vintageimprovements
        .curving(
          'createdelightcore:incomplete_blank_pattern',
          'createdelightcore:incomplete_blank_pattern'
        ),
    ])
    .transitionalItem('createdelightcore:incomplete_blank_pattern')
    .loops(1)
    .id('createdelightcore:blank_pattern_2');

  // 样板修改器
  create
    .sequenced_assembly('extendedae:pattern_modifier', 'ae2:blank_pattern', [
      cd_deploy('createdelightcore:incomplete_pattern_modifier', [
        'createdelightcore:incomplete_pattern_modifier',
        'ae2:logic_processor',
      ]),
      cd_deploy('createdelightcore:incomplete_pattern_modifier', [
        'createdelightcore:incomplete_pattern_modifier',
        '#c:dyes/green',
      ]),
      vintageimprovements
        .curving(
          'createdelightcore:incomplete_pattern_modifier',
          'createdelightcore:incomplete_pattern_modifier'
        ),
    ])
    .transitionalItem('createdelightcore:incomplete_pattern_modifier')
    .loops(1)
    .id('createdelightcore:pattern_modifier_1');
  event.remove({ id: 'extendedae:pattern_modifier' });

  // 无线终端
  create
    .sequenced_assembly('ae2:wireless_terminal', 'ae2:terminal', [
      cd_deploy('createdelightcore:incomplete_wireless_terminal', [
        'createdelightcore:incomplete_wireless_terminal',
        'ae2:dense_energy_cell',
      ]),
      cd_deploy('createdelightcore:incomplete_wireless_terminal', [
        'createdelightcore:incomplete_wireless_terminal',
        'ae2:wireless_receiver',
      ]),
      cd_deploy('createdelightcore:incomplete_wireless_terminal', [
          'createdelightcore:incomplete_wireless_terminal',
          '#ae2:quartz_wrench',
        ]),
    ])
    .loops(1)
    .transitionalItem('createdelightcore:incomplete_wireless_terminal')
    .id('createdelightcore:wireless_terminal');
  event.remove({ id: 'ae2:network/wireless_terminal' });

  create
    .sequenced_assembly('ae2:wireless_crafting_terminal', 'ae2:crafting_terminal', [
      cd_deploy('createdelightcore:incomplete_wireless_crafting_terminal', [
        'createdelightcore:incomplete_wireless_crafting_terminal',
        'ae2:dense_energy_cell',
      ]),
      cd_deploy('createdelightcore:incomplete_wireless_crafting_terminal', [
        'createdelightcore:incomplete_wireless_crafting_terminal',
        'ae2:wireless_receiver',
      ]),
      cd_deploy('createdelightcore:incomplete_wireless_crafting_terminal', [
          'createdelightcore:incomplete_wireless_crafting_terminal',
          '#ae2:quartz_wrench',
        ]),
    ])
    .loops(1)
    .transitionalItem('createdelightcore:incomplete_wireless_crafting_terminal')
    .id('createdelightcore:wireless_crafting_terminal_1');
  event.remove({ id: 'ae2:network/wireless_crafting_terminal' });

  create
    .sequenced_assembly(
      'ae2wtlib:wireless_pattern_access_terminal',
      'ae2:pattern_access_terminal',
      [
        cd_deploy('createdelightcore:incomplete_wireless_pattern_access_terminal', [
          'createdelightcore:incomplete_wireless_pattern_access_terminal',
          'ae2:dense_energy_cell',
        ]),
        cd_deploy('createdelightcore:incomplete_wireless_pattern_access_terminal', [
          'createdelightcore:incomplete_wireless_pattern_access_terminal',
          'ae2:wireless_receiver',
        ]),
        cd_deploy('createdelightcore:incomplete_wireless_pattern_access_terminal', [
            'createdelightcore:incomplete_wireless_pattern_access_terminal',
            '#ae2:quartz_wrench',
          ]),
      ]
    )
    .loops(1)
    .transitionalItem('createdelightcore:incomplete_wireless_pattern_access_terminal')
    .id('createdelightcore:wireless_pattern_access_terminal');
  event.remove({ id: 'ae2wtlib:pattern_access/wireless_pattern_access_terminal' });

  create
    .sequenced_assembly(
      'ae2wtlib:wireless_pattern_encoding_terminal',
      'ae2:pattern_encoding_terminal',
      [
        cd_deploy('createdelightcore:incomplete_wireless_pattern_encoding_terminal', [
          'createdelightcore:incomplete_wireless_pattern_encoding_terminal',
          'ae2:dense_energy_cell',
        ]),
        cd_deploy('createdelightcore:incomplete_wireless_pattern_encoding_terminal', [
          'createdelightcore:incomplete_wireless_pattern_encoding_terminal',
          'ae2:wireless_receiver',
        ]),
        cd_deploy('createdelightcore:incomplete_wireless_pattern_encoding_terminal', [
            'createdelightcore:incomplete_wireless_pattern_encoding_terminal',
            '#ae2:quartz_wrench',
          ]),
      ]
    )
    .loops(1)
    .transitionalItem('createdelightcore:incomplete_wireless_pattern_encoding_terminal')
    .id('createdelightcore:wireless_pattern_encoding_terminal');
  event.remove({ id: 'ae2wtlib:pattern_encoding/wireless_pattern_encoding_terminal' });

  create
    .sequenced_assembly(
      'extendedae:wireless_ex_pat',
      'extendedae:ex_pattern_access_part',
      [
        cd_deploy('createdelightcore:incomplete_wireless_ex_pat', [
          'createdelightcore:incomplete_wireless_ex_pat',
          'ae2:dense_energy_cell',
        ]),
        cd_deploy('createdelightcore:incomplete_wireless_ex_pat', [
          'createdelightcore:incomplete_wireless_ex_pat',
          'ae2:wireless_receiver',
        ]),
        cd_deploy('createdelightcore:incomplete_wireless_ex_pat', [
            'createdelightcore:incomplete_wireless_ex_pat',
            '#ae2:quartz_wrench',
          ]),
      ]
    )
    .loops(1)
    .transitionalItem('createdelightcore:incomplete_wireless_ex_pat')
    .id('createdelightcore:wireless_ex_pat');
  event.remove({ id: 'extendedae:wireless_ex_pat' });

  create
    .sequenced_assembly('ae2:wireless_crafting_terminal', 'ae2:wireless_terminal', [
      cd_deploy('createdelightcore:incomplete_wireless_crafting_terminal', [
        'createdelightcore:incomplete_wireless_crafting_terminal',
        'minecraft:crafting_table',
      ]),
      cd_deploy('createdelightcore:incomplete_wireless_crafting_terminal', [
        'createdelightcore:incomplete_wireless_crafting_terminal',
        'ae2:calculation_processor',
      ]),
    ])
    .transitionalItem('createdelightcore:incomplete_wireless_crafting_terminal')
    .loops(1)
    .id('createdelightcore:wireless_crafting_terminal_2');
  event.remove({ id: 'ae2:network/upgrade_wireless_crafting_terminal' });
});
