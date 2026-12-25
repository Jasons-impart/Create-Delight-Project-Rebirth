// priority: 800
// 由 CDR 创造标签移植
try {
  StartupEvents.modifyCreativeTab('ae2omnicells:ae2_omni_cells_creative_tab', (e) => {
    const add = (arr) =>
      global.cdTabAdd(
        e,
        arr.filter((i) => global.itemStackExists(i))
      );
    add([
      'createdelightcore:initial_processing_of_printed_omni_link_processor',
      'createdelightcore:omni_link_processor_inscribed',
      'createdelightcore:initial_processing_of_printed_complex_link_processor',
      'createdelightcore:complex_link_processor_inscribed',
      'createdelightcore:initial_processing_of_printed_multidimensional_expansion_processor',
      'createdelightcore:multidimensional_expansion_processor_inscribed',
      'createdelightcore:initial_processing_of_omni_cell_housing',
      'createdelightcore:omni_cell_housing_blank',
      'createdelightcore:unformed_omni_cell_housing',
      'createdelightcore:initial_processing_of_complex_omni_cell_housing',
      'createdelightcore:complex_omni_cell_housing_blank',
      'createdelightcore:unformed_complex_omni_cell_housing',
      'createdelightcore:initial_processing_of_quantum_omni_cell_housing',
      'createdelightcore:quantum_omni_cell_housing_blank',
      'createdelightcore:unformed_quantum_omni_cell_housing',
      'createdelightcore:ultimate_universal_press',
    ]);
  });
} catch (err) {
  console.warn('[创造标签跳过] ' + err);
}
