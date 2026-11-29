if (global.hasMod('iceandfire')) {
  // Restrict natural/structure/spawner spawns. Spawn eggs, commands, summons,
  // events (including Gateways) and triggered spawns keep their original dimension.
  const restrictedSpawnTypes = [
    'NATURAL',
    'CHUNK_GENERATION',
    'STRUCTURE',
    'PATROL',
    'JOCKEY',
    'REINFORCEMENT',
    'SPAWNER',
    'TRIAL_SPAWNER',
  ];

  const dimensionId = (level) => {
    const dim = level.dimension;
    if (dim == null) {
      return '';
    }
    if (typeof dim === 'string') {
      return dim;
    }
    if (typeof dim.location === 'function') {
      return String(dim.location());
    }
    const text = String(dim);
    const match = text.match(/([a-z0-9_.-]+:[a-z0-9_./-]+)/i);
    return match ? match[1] : text;
  };

  const spawnTypeName = (event) =>
    String(event.type != null ? event.type : event.getType()).toUpperCase();

  const restrictToDimension = (entityIds, allowedDimension) => {
    entityIds.forEach((id) => {
      EntityEvents.checkSpawn(id, (event) => {
        if (!restrictedSpawnTypes.includes(spawnTypeName(event))) {
          return;
        }
        if (dimensionId(event.level) !== allowedDimension) {
          event.cancel();
        }
      });
    });
  };

  if (global.hasMod('northstar')) {
    restrictToDimension(
      [
        'iceandfire:dread_beast',
        'iceandfire:dread_ghoul',
        'iceandfire:dread_horse',
        'iceandfire:dread_knight',
        'iceandfire:dread_lich',
        'iceandfire:dread_scuttler',
        'iceandfire:dread_thrall',
      ],
      'northstar:mars'
    );
  }

  if (global.hasMod('createdelightcore')) {
    restrictToDimension(
      ['iceandfire:siren', 'iceandfire:sea_serpent'],
      'createdelightcore:enceladus_dimension'
    );
  }
}
