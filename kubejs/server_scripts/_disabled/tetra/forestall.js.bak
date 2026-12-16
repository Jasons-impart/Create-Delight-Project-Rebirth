PlayerEvents.tick((e) => {
  const { player } = e;
  let item = player.mainHandItem;
  if (!(item.item instanceof global.CDServerJavaClasses.$ModularItem)) return;
  if (!TetraUtil.itemHasEffect(item, 'createdelightcore:forstall')) return;
  let efficiency = TetraUtil.getEffectEfficiency(item, 'createdelightcore:forstall');
  let name = 'tetra_effect_forstall_countdown';
  let count = player.persistentData.getInt(name);
  if (count == null) player.persistentData.putInt(name, efficiency * 20);
  else if (count > 0) {
    if (count == 1) {
      player.sendData('kubejs_player_playsound', { soundEvent: 'minecraft:block.chain.place' });
    }
    player.persistentData.putInt(name, --count);
  }
});
/**
 *
 * @param {Internal.LivingHurtEvent} e
 */
function TetraForstallAttackEffect(e) {
  let player = e.getSource().getPlayer();
  if (player == null || !player.isPlayer()) return;
  let item = player.mainHandItem;

  if (item.item instanceof global.CDServerJavaClasses.$ModularItem) {
    if (TetraUtil.itemHasEffect(item, 'createdelightcore:forstall')) {
      let efficiency = TetraUtil.getEffectEfficiency(item, 'createdelightcore:forstall');
      let level = TetraUtil.getEffectLevel(item, 'createdelightcore:forstall');
      let count = player.persistentData.get('tetra_effect_forstall_countdown');
      if (count == 0) {
        e.setAmount(e.amount * level);
      }
      player.persistentData.putInt('tetra_effect_forstall_countdown', efficiency * 20);
    }
  }
}
