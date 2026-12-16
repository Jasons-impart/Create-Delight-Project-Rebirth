/**
 *
 * @param {Internal.LivingHurtEvent} e
 */
function TetraDragonRestraintEvent(e) {
  let player = e.getSource().getPlayer();
  if (player == null || !player.isPlayer()) return;
  let item = player.mainHandItem;

  if (item.item instanceof global.CDServerJavaClasses.$ModularItem) {
    ['ice', 'fire', 'lightning'].forEach((dragonType) => {
      if (TetraUtil.itemHasEffect(item, `createdelightcore:${dragonType}_dragon_restraint`)) {
        let level = TetraUtil.getEffectLevel(
          item,
          `createdelightcore:${dragonType}_dragon_restraint`
        );
        if (e.entity.type == `iceandfire:${dragonType}_dragon`) e.setAmount(e.amount + level);
      }
    });
  }
}
