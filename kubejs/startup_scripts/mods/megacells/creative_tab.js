// priority: 800
// 由 CDR 创造标签移植
try {
  StartupEvents.modifyCreativeTab('megacells:tab', (e) => {
    const add = (arr) =>
      global.cdTabAdd(
        e,
        arr.filter((i) => global.itemStackExists(i))
      );
    add([
      'createdelightcore:sky_stone_paste',
      'createdelightcore:initial_processing_of_printed_accumulation_processor',
      'createdelightcore:accumulation_processor_inscribed',
      'createdelightcore:mega_item_cell_housing_blank',
      'createdelightcore:mega_fluid_cell_housing_blank',
      'createdelightcore:initial_processing_of_mega_item_cell_housing',
      'createdelightcore:initial_processing_of_mega_fluid_cell_housing',
      'createdelightcore:unformed_mega_item_cell_housing',
      'createdelightcore:unformed_mega_fluid_cell_housing',
    ]);
    global.cdTabRemove(e, [
      'megacells:mega_interface',
      'megacells:mega_pattern_provider',
      'megacells:cable_mega_interface',
      'megacells:cable_mega_pattern_provider',
    ]);
  });
} catch (err) {
  console.warn('[创造标签跳过] ' + err);
}
