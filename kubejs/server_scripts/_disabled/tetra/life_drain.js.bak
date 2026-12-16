/**
 *
 * @param {Internal.LivingHurtEvent} e
 */
function TetraLifeDrainEffect(e) {
  let player = e.getSource().getPlayer();
  if (player == null || !player.isPlayer()) return;
  let item = player.mainHandItem;

  if (item.item instanceof global.CDServerJavaClasses.$ModularItem) {
    if (TetraUtil.itemHasEffect(item, 'createdelightcore:life_drain')) {
      let level = TetraUtil.getEffectLevel(item, 'createdelightcore:life_drain');
      player.heal((level / 100) * e.amount);
    }
  }
}
