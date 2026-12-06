/**
 *
 * @param {Internal.LivingHurtEvent} e
 */
function TetraChargeAttackEffect(e) {
  const { entity, source } = e;
  const { player } = source;
  if (player == null || !player.player) return;
  let item = player.mainHandItem;
  if (item == null || item.empty) return;
  if (
    !(item.item instanceof global.CDServerJavaClasses.$ModularItem) ||
    !TetraUtil.itemHasEffect(item, 'createdelightcore:charge')
  )
    return;
  let level = TetraUtil.getEffectLevel(item, 'createdelightcore:charge');
  let efficiency = TetraUtil.getEffectEfficiency(item, 'createdelightcore:charge');
  let energy = item.nbt.getInt('energy');
  if (efficiency > energy) return;
  item.nbt.putInt('energy', energy - efficiency);
  e.setAmount(e.amount + level);
}
