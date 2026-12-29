// TACZ 1.1.7+ stores identities in minecraft:custom_data; its own ingredient supports partial NBT.
if (
  global.hasAllMods([
    'tacz',
    'create',
    'createdelightcore',
    'create_sa',
    'createaddition',
    'vintageimprovements',
    'createmetallurgy',
    'createprism',
  ])
) {
  ServerEvents.recipes((event) => {
    const { create } = event.recipes;
    const id = (path) => `createdelightcore:tacz/${path}`;
    const itemIds = {
      attachment: 'tacz:attachment',
      ammo: 'tacz:ammo',
      gun: 'tacz:modern_kinetic_gun',
    };
    const keys = { attachment: 'AttachmentId', ammo: 'AmmoId', gun: 'GunId' };
    const data = (idValue, kind) => {
      const result = {};
      result[keys[kind]] = idValue;
      return result;
    };
    const output = (idValue, kind, count, mode, barrel) => {
      const nbt = data(idValue, kind);
      if (kind === 'gun') {
        Object.assign(nbt, {
          GunCurrentAmmoCount: 0,
          GunFireMode: mode,
          HasBulletInBarrel: barrel,
        });
      }
      return {
        id: itemIds[kind],
        count: count,
        components: { 'minecraft:custom_data': nbt },
      };
    };
    const part = (idValue, kind, partial) => ({
      type: 'tacz:nbt',
      items: itemIds[kind],
      nbt: data(idValue, kind),
      partial: partial,
    });
    const ingredient = (value) =>
      typeof value !== 'string'
        ? value
        : value.startsWith('#')
          ? { tag: value.slice(1) }
          : { item: value };
    const add = (name, recipe) => event.custom(recipe).id(id(name));
    const shaped = (name, result, pattern, key) => {
      Object.keys(key).forEach((k) => (key[k] = ingredient(key[k])));
      add(name, { type: 'minecraft:crafting_shaped', pattern: pattern, key: key, result: result });
    };
    const addGun = (name, result, pattern, key) =>
      create
        .mechanical_crafting(result, pattern, key)
        .id(id(name));

    const acid = () => Fluid.of('vintageimprovements:sulfuric_acid', 100);

    create
      .mixing('4x createdelightcore:guncotton', [
        acid(),
        'minecraft:gunpowder',
        'minecraft:paper',
      ])
      .id(id('mixing/guncotton_paper_gunpowder'));
    create
      .mixing('4x createdelightcore:guncotton', [
        acid(),
        Fluid.of('supplementaries:lumisene', 100),
        'minecraft:paper',
      ])
      .id(id('mixing/guncotton_paper_lumisene'));
    create
      .mixing('16x createdelightcore:guncotton', [
        acid(),
        'minecraft:gunpowder',
        'createdelightcore:graycotton',
      ])
      .id(id('mixing/guncotton_graycotton_gunpowder'));
    create
      .mixing('16x createdelightcore:guncotton', [
        acid(),
        Fluid.of('supplementaries:lumisene', 100),
        'createdelightcore:graycotton',
      ])
      .id(id('mixing/guncotton_graycotton_lumisene'));

    addGun(
      'pistol_revolver_torque',
      output('create_armorer:pistol_revolver_torque', 'gun', 1, 'SEMI', true),
      ['AAAA', 'BBCD', ' EFD', '   D'],
      {
        A: 'create:brass_sheet',
        B: 'create:fluid_pipe',
        C: 'create_sa:steam_engine',
        D: '#minecraft:logs',
        E: 'createdelightcore:iron_casing',
        F: 'create:precision_mechanism',
      }
    );
    addGun(
      'pistol_auto_stress',
      output('create_armorer:pistol_auto_stress', 'gun', 1, 'SEMI', true),
      ['AAAA', 'BBCD', 'EFGD', '   D'],
      {
        A: 'create:brass_sheet',
        B: 'create:fluid_pipe',
        C: 'create_sa:heat_engine',
        D: '#minecraft:logs',
        E: 'vintageimprovements:andesite_sheet',
        F: 'createdelightcore:iron_casing',
        G: 'create:precision_mechanism',
      }
    );
    addGun(
      'sniper_semi_clockwork',
      output('create_armorer:sniper_semi_clockwork', 'gun', 1, 'SEMI', true),
      ['AAAABB ', 'CCCDEFB', 'GGGGHI ', '      I'],
      {
        A: 'create:brass_sheet',
        B: 'createdelightcore:steel_sheet',
        C: 'create:fluid_pipe',
        D: 'createdelightcore:iron_casing',
        E: 'create_sa:steam_engine',
        F: 'vintageimprovements:steel_rod',
        G: 'create:copper_sheet',
        H: 'create:precision_mechanism',
        I: '#minecraft:logs',
      }
    );
    addGun(
      'rifle_assult_crane',
      output('create_armorer:rifle_assult_crane', 'gun', 1, 'AUTO', true),
      ['AAAAB  ', 'CCCDEFB', ' AAAGH ', '      H'],
      {
        A: 'create:brass_sheet',
        B: 'createdelightcore:steel_sheet',
        C: 'create:fluid_pipe',
        D: 'createdelightcore:iron_casing',
        E: 'create_sa:steam_engine',
        F: 'vintageimprovements:steel_rod',
        G: 'create:precision_mechanism',
        H: '#minecraft:logs',
      }
    );
    addGun(
      'shotgun_db_stone',
      output('create_armorer:shotgun_db_stone', 'gun', 1, 'SEMI', true),
      ['AAAB  ', 'CCDE  ', 'CCAFG ', '     G'],
      {
        A: 'createdelightcore:steel_sheet',
        B: 'create:brass_sheet',
        C: 'create:fluid_pipe',
        D: 'createdelightcore:iron_casing',
        E: 'create_sa:steam_engine',
        F: 'create:precision_mechanism',
        G: '#minecraft:logs',
      }
    );
    addGun(
      'mg_platemag_flywheel',
      output('create_armorer:mg_platemag_flywheel', 'gun', 1, 'AUTO', true),
      [' ABBA  ', 'CDDDEFC', 'C  GH  ', '     H '],
      {
        A: 'create:brass_sheet',
        B: 'createdelightcore:iron_casing',
        C: 'createdelightcore:steel_sheet',
        D: 'create:fluid_pipe',
        E: 'create_sa:steam_engine',
        F: 'vintageimprovements:steel_rod',
        G: 'create:precision_mechanism',
        H: '#minecraft:logs',
      }
    );
    addGun(
      'shotgun_pump_bearing',
      output('create_armorer:shotgun_pump_bearing', 'gun', 1, 'SEMI', false),
      ['   AAA  ', 'BBBBCA  ', '  BBDEFF'],
      {
        A: 'create:brass_sheet',
        B: 'create:fluid_pipe',
        C: 'create_sa:steam_engine',
        D: 'createdelightcore:iron_casing',
        E: 'create:precision_mechanism',
        F: '#minecraft:logs',
      }
    );
    addGun(
      'smg_auto_crank',
      output('create_armorer:smg_auto_crank', 'gun', 1, 'AUTO', false),
      ['AAAB  ', 'CCCDEB', 'FAGH  ', '    H '],
      {
        A: 'create:brass_sheet',
        B: 'create:brass_sheet',
        C: 'create:fluid_pipe',
        D: 'create_sa:steam_engine',
        E: 'vintageimprovements:steel_rod',
        F: 'createdelightcore:iron_casing',
        G: 'create:precision_mechanism',
        H: '#minecraft:logs',
      }
    );

    shaped(
      'sight_standard',
      output('create_armorer:sight_standard', 'attachment', 1),
      [' A ', 'BCB', ' A '],
      {
        A: 'create:brass_sheet',
        B: 'createprism:brass_glass_casing',
        C: 'create:precision_mechanism',
      }
    );
    shaped(
      'sight_medium_distance',
      output('create_armorer:sight_medium_distance', 'attachment', 1),
      ['AAA', 'BCB', 'AAA'],
      {
        A: 'create:brass_sheet',
        B: 'createprism:brass_glass_casing',
        C: part('create_armorer:sight_standard', 'attachment', false),
      }
    );
    shaped(
      'scope_telephoto',
      output('create_armorer:scope_telephoto', 'attachment', 1),
      ['AAA', 'BCB', 'AAA'],
      {
        A: 'create:brass_sheet',
        B: 'createprism:brass_glass_casing',
        C: part('create_armorer:sight_medium_distance', 'attachment', false),
      }
    );
    shaped('grip_gantry_shaft', output('create_armorer:grip_gantry_shaft', 'attachment', 1), ['A', 'A'], {
      A: 'create:gantry_shaft',
    });
    shaped(
      'grip_wooden',
      output('create_armorer:grip_wooden', 'attachment', 1),
      [' A ', ' B ', ' A '],
      { A: 'create:andesite_alloy', B: '#minecraft:logs' }
    );
    shaped(
      'muzzle_refit_brass_retractor',
      output('create_armorer:muzzle_refit_brass_retractor', 'attachment', 1),
      ['AAA', '   ', 'AAA'],
      { A: 'createaddition:brass_rod' }
    );
    shaped(
      'extended_mag_ca_1',
      output('create_armorer:extended_mag_ca_1', 'attachment', 1),
      ['ABA', 'ACA', 'ADA'],
      {
        A: 'vintageimprovements:andesite_sheet',
        B: 'create_sa:heat_engine',
        C: 'create:andesite_alloy',
        D: 'createdelightcore:iron_casing',
      }
    );
    shaped(
      'extended_mag_ca_2',
      output('create_armorer:extended_mag_ca_2', 'attachment', 1),
      ['ABA', 'ACA', 'ADA'],
      {
        A: 'create:copper_sheet',
        B: 'create_sa:hydraulic_engine',
        C: part('create_armorer:extended_mag_ca_1', 'attachment', false),
        D: 'createdelightcore:iron_casing',
      }
    );
    shaped(
      'extended_mag_ca_3',
      output('create_armorer:extended_mag_ca_3', 'attachment', 1),
      ['ABA', 'ACA', 'ADA'],
      {
        A: 'create:brass_sheet',
        B: 'create_sa:steam_engine',
        C: part('create_armorer:extended_mag_ca_2', 'attachment', false),
        D: 'createdelightcore:iron_casing',
      }
    );
    shaped(
      'muzzle_refit_iron_spike',
      output('create_armorer:muzzle_refit_iron_spike', 'attachment', 1),
      ['AAA', 'B  '],
      { A: '#c:plates/steel', B: '#c:nuggets/iron' }
    );

    const steelRod = 'vintageimprovements:steel_rod';
    create
      .sequenced_assembly(
        output('create_armorer:muzzle_refit_lava_perfusion_bottle', 'attachment', 1),
        steelRod,
        [create.deploying(steelRod, [steelRod, 'create_sa:small_fueling_tank'])]
      )
      .loops(2)
      .transitionalItem(steelRod)
      .id(id('muzzle_refit_lava_perfusion_bottle'));

    const fluidPipe = 'create:fluid_pipe';
    create
      .sequenced_assembly(
        output('create_armorer:muzzle_refit_bigger_cylinder', 'attachment', 1),
        fluidPipe,
        [create.deploying(fluidPipe, [fluidPipe, 'create_sa:small_fueling_tank'])]
      )
      .loops(2)
      .transitionalItem(fluidPipe)
      .id(id('muzzle_refit_bigger_cylinder'));

    const ammoAssemblies = [
      {
        ammo: 'slap',
        base: 'vintageimprovements:bronze_sheet',
        additive: 'createmetallurgy:tungsten_nugget',
      },
      {
        ammo: 'rbapb',
        base: 'create:brass_sheet',
        additive: 'createmetallurgy:tungsten_nugget',
      },
      {
        ammo: 'gas_pistol_ammo',
        base: 'create:copper_sheet',
        additive: 'minecraft:iron_nugget',
      },
      {
        ammo: '12g',
        base: 'create:iron_sheet',
        additive: 'create:copper_nugget',
      },
    ];
    ammoAssemblies.forEach(({ ammo, base, additive }) => {
      const incomplete = `createdelightcore:incomplete_${ammo}`;
      create
        .sequenced_assembly(incomplete, base, [
          create.deploying(incomplete, [incomplete, additive]),
          create.deploying(incomplete, [incomplete, 'createdelightcore:guncotton']),
          create.pressing(incomplete, incomplete),
        ])
        .loops(1)
        .transitionalItem(incomplete)
        .id(id(`sequenced_assembly/incomplete_${ammo}`));
    });

    create
      .cutting(output('create_armorer:slap', 'ammo', 2), 'createdelightcore:incomplete_slap')
      .id(id('cutting/slap'));
    create
      .cutting(output('create_armorer:rbapb', 'ammo', 2), 'createdelightcore:incomplete_rbapb')
      .id(id('cutting/rbapb'));
    create
      .cutting(
        output('create_armorer:gas_pistol_ammo', 'ammo', 3),
        'createdelightcore:incomplete_gas_pistol_ammo'
      )
      .id(id('cutting/gas_pistol_ammo'));
    create
      .cutting(output('tacz:12g', 'ammo', 1), 'createdelightcore:incomplete_12g')
      .id(id('cutting/12g'));

    create
      .filling(output('create_armorer:special_melee_wrench', 'gun', 1, 'SEMI', false), [
        'create:wrench',
        Fluid.of('createdelightcore:malice_solution', 1000),
      ])
      .id(id('special_melee_wrench'));
  });
}
