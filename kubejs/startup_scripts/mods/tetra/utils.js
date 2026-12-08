// priority: 1750
// TetraUtil —— Tetra 7.0 适配版。
// 参考包用 $IModularItem + CDServerJavaClasses；Tetra 7.0 里效果查询仍然在
// se.mickelus.tetra.items.modular.IModularItem 接口上（getEffects / getEffectLevel /
// getEffectEfficiency 均存在），而 ModularItem 实现类本身没有这些方法，所以这里显式
// 加载接口，并在类缺失时整体降级，避免影响启动。
let $IModularItem = null;
try {
  $IModularItem = Java.loadClass('se.mickelus.tetra.items.modular.IModularItem');
} catch (err) {
  console.warn('[CD-Port] Tetra IModularItem 不可用：' + err);
}

global.TetraUtil = {
  available() {
    return $IModularItem != null && global.CDStartupJavaClasses.$ItemEffect != null;
  },

  /**
   * @param {Internal.ItemStack} itemStack
   * @returns {Internal.IModularItem|null}
   */
  getItem(itemStack) {
    if (!this.available() || itemStack == null || itemStack.empty) return null;
    const item = itemStack.item;
    return item instanceof $IModularItem ? item : null;
  },

  /**
   * @param {Internal.ItemStack} itemStack
   * @returns {Internal.List<Internal.ItemEffect>}
   */
  getItemEffects(itemStack) {
    const item = this.getItem(itemStack);
    return item == null ? Utils.newList() : item.getEffects(itemStack);
  },

  /**
   * @param {Internal.ItemStack} itemStack
   * @param {string} effectKey
   * @returns {boolean}
   */
  itemHasEffect(itemStack, effectKey) {
    const item = this.getItem(itemStack);
    if (item == null) return false;
    return item
      .getEffects(itemStack)
      .contains(global.CDStartupJavaClasses.$ItemEffect.get(effectKey));
  },

  /**
   * @param {string} key
   * @returns {Internal.ItemEffect}
   */
  getEffectFromKey(key) {
    return global.CDStartupJavaClasses.$ItemEffect.get(key);
  },

  /**
   * @param {Internal.ItemStack} itemStack
   * @param {string} effectKey
   * @returns {number}
   */
  getEffectLevel(itemStack, effectKey) {
    const item = this.getItem(itemStack);
    if (item == null) return 0;
    return item.getEffectLevel(itemStack, global.CDStartupJavaClasses.$ItemEffect.get(effectKey));
  },

  /**
   * @param {Internal.ItemStack} itemStack
   * @param {string} effectKey
   * @returns {number}
   */
  getEffectEfficiency(itemStack, effectKey) {
    const item = this.getItem(itemStack);
    if (item == null) return 0;
    return item.getEffectEfficiency(
      itemStack,
      global.CDStartupJavaClasses.$ItemEffect.get(effectKey)
    );
  },

  /**
   * 取主手/副手较高的效果等级。
   * @param {Internal.LivingEntity} entity
   * @param {string} effectKey
   * @returns {number}
   */
  getHeldEffectLevel(entity, effectKey) {
    if (entity == null) return 0;
    return Math.max(
      this.getEffectLevel(entity.mainHandItem, effectKey),
      this.getEffectLevel(entity.offHandItem, effectKey)
    );
  },
};
