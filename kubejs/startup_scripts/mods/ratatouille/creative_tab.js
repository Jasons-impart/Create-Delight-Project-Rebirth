// priority: 800
// 由 CDR 创造标签移植
try {
  StartupEvents.modifyCreativeTab('ratatouille:base', (e) => {
    const add = (arr) =>
      global.cdTabAdd(
        e,
        arr.filter((i) => global.itemStackExists(i))
      );
    global.cdTabRemove(e, [
      'ratatouille:compost_residue',
      'ratatouille:boil_stone',
      'ratatouille:ripen_matter_fold',
      'ratatouille:compost_mass',
      'ratatouille:bio_gas_bucket',
      'ratatouille:compost_tea_bucket',
      'ratatouille:egg_yolk_bucket',
      'ratatouille:cake_batter_bucket',
      'ratatouille:bio_gas',
      'ratatouille:compost_tea',
      'ratatouille:compost_residue_fluid',
      'ratatouille:mince_meat_bucket',
      'ratatouille:compost_tower',
      'ratatouille:fish_feed',
    ]);
    add([
      'createdelightcore:empty_popsicle_mold_filled',
      'createdelightcore:empty_popsicle_mold_solid',
      'createdelightcore:chorus_fruit_popsicle_mold_filled',
      'createdelightcore:chorus_fruit_popsicle_mold_solid',
      'createdelightcore:tear_popsicle_mold_filled',
      'createdelightcore:tear_popsicle_mold_solid',
      'createdelightcore:milk_popsicle_mold_filled',
      'createdelightcore:milk_popsicle_mold_solid',
      'createdelightcore:hamimelon_popsicle_mold_filled',
      'createdelightcore:hamimelon_popsicle_mold_solid',
      'createdelightcore:lime_popsicle_mold_filled',
      'createdelightcore:lime_popsicle_mold_solid',
      'createdelightcore:kiwi_popsicle_mold_filled',
      'createdelightcore:kiwi_popsicle_mold_solid',
      'createdelightcore:berry_popsicle_mold_filled',
      'createdelightcore:berry_popsicle_mold_solid',
      'createdelightcore:big_popsicle_mold_filled',
      'createdelightcore:big_popsicle_mold_solid',
      'createdelightcore:corn_popsicle_mold_filled',
      'createdelightcore:corn_popsicle_mold_solid',
      'createdelightcore:green_tongue_mold_filled',
      'createdelightcore:green_tongue_mold_solid',
    ]);
  });
} catch (err) {
  console.warn('[创造标签跳过] ' + err);
}
