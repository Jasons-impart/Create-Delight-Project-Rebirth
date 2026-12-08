/**
 *
 * @param {Internal.LivingHurtEvent} e
 */
function TetraOverwhelmAttackEffect(e) {
  if (e.source.indirect) return;
  let player = e.getSource().getPlayer();
  let entity = e.getEntity();
  if (player == null || !player.isPlayer()) return;
  let item = player.mainHandItem;
  if (item.item instanceof global.CDServerJavaClasses.$ModularItem) {
    if (TetraUtil.itemHasEffect(item, 'createdelightcore:overwhelm')) {
      let level = TetraUtil.getEffectLevel(item, 'createdelightcore:overwhelm');
      let hp = entity.health;
      //TODO: 需要更多测试
      entity.attack(player.damageSources().generic(), (hp * level) / 100);
    }
  }
}
