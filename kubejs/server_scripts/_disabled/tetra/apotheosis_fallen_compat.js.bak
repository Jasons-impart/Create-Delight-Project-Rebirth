// priority: 1100

(() => {
  const applyMmtStaffLootCategory = () => {
    try {
      const cdFallensClasses = global.CDServerJavaClasses;
      if (cdFallensClasses == null) return;
      // 1.21 的 Apotheosis 把 AdventureConfig 搬到 dev.shadowsoffire.apotheosis.AdventureConfig，
      // 该字段可能解析失败（null），此时直接跳过，避免 tooltip/掉落分类注入崩溃。
      if (cdFallensClasses.$AdventureConfig == null || cdFallensClasses.$StaffLootCategory == null)
        return;
      const itemId = new cdFallensClasses.$ResourceLocation(
        'more_mod_tetra',
        'modular_mmt_iron_staff'
      );
      cdFallensClasses.$AdventureConfig.TYPE_OVERRIDES.put(
        itemId,
        cdFallensClasses.$StaffLootCategory.STAFF
      );
    } catch (err) {
      console.warn('[tetra] mmt staff 掉落分类注入失败: ' + err);
    }
  };

  // Apply immediately on script load/reload, then re-apply after server startup in
  // case Apotheosis reloads its legacy config later in the loading sequence.
  applyMmtStaffLootCategory();
  ServerEvents.loaded(() => applyMmtStaffLootCategory());
})();
