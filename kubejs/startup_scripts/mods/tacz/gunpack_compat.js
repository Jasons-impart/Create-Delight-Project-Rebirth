// priority: 700
// 由 CDR startup_scripts/TACZ/gunpack_compat.js 移植
// 作用：把 CDR 里给 create_armorer 枪械包做的剔除逻辑保留下来。
// CDPR 未安装 create_armorer，也没有 TaCZStartupEvents 这个扩展点，
// 因此先判断事件对象是否存在，整段静默跳过，不产生任何日志噪音。
if (typeof TaCZStartupEvents !== 'undefined' && TaCZStartupEvents != null) {
  try {
    TaCZStartupEvents.attachmentIndexLoad((event) => {
      try {
        const id = event.getId().toString();
        if (
          [
            'create_armorer:grip_pipe',
            'create_armorer:muzzle_pipe',
            'create_armorer:scope_pipe',
            'create_armorer:muzzle_refit_energy_blade',
          ].includes(id)
        ) {
          return event.removeAttachment();
        }
      } catch (err) {
        // 忽略：附件不存在或已被其他包移除
      }
    });

    TaCZStartupEvents.gunIndexLoad((event) => {
      try {
        if (event.getId().toString() === 'create_armorer:special_melee_atomic') {
          return event.removeGun();
        }
      } catch (err) {
        // 忽略
      }
    });
  } catch (err) {
    console.warn('[TaCZ 枪包兼容] ' + err);
  }
}
