(() => {
  const PonderUtil = CDPR_PONDER.PonderUtil;
  const { CreateSceneBuilder, BlockStateProperties, Direction, ACParticleRegistry } =
    CDPR_PONDER.PonderClasses;

  Ponder.tags((event) => {
    event.createTag(
      'createdelight:multiblock',
      'createdelightcore:centrifuge_rotor',
      '多方块机器',
      '整合包自制的多方块机器',
      [
        'createdelightcore:alloy_electric_furnace',
        'createdelightcore:big_centrifuge',
        'createdelightcore:butchery_room',
        'createdelightcore:fission_reactor',
        'createdelightcore:hydropower_station',
      ]
    );
  });
})();
