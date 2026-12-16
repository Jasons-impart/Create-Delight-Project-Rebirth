// 1.21.1 / KubeJS 2101 适配版
// 旧 API addAdvanced(filter, (item, advanced, text) => {}) 已移除，
// 统一改为 modify(filter, (tooltip: TooltipActionBuilder) => {})。
// 调用方传入的 items 是物品 id 字符串数组，所以不再需要从 item 反查 id。

// cdItemExists 由 00_client_helpers.js 提供（本文件加载更晚）

/** @param {Internal.ModifyItemTooltipsKubeEvent} event @param {string[]} items */
function clearAddShiftTooltip(event, items) {
  items.forEach((id) => {
    if (!cdItemExists(id)) return;
    event.modify(id, (tooltip) => {
      tooltip.clear();
      tooltip.add([Text.translate(`item.${id.split(':')[0]}.${id.split(':')[1]}`)]);
      if (!cdShift()) {
        tooltip.insert(1, [Text.translatable('tooltip.createdelight.hold_shift_to_see_more_info')]);
      } else {
        tooltip.insert(1, [Text.translatable('tooltip.createdelight.hold_shift')]);
        tooltip.insert(2, [Text.translatable(`tooltip.createdelight.shift_${id.split(':')[1]}`)]);
      }
    });
  });
}

/** @param {Internal.ModifyItemTooltipsKubeEvent} event @param {string[]} items */
function addShiftTooltip(event, items) {
  items.forEach((id) => {
    if (!cdItemExists(id)) return;
    event.modify(id, (tooltip) => {
      if (!cdShift()) {
        tooltip.insert(1, [Text.translatable('tooltip.createdelight.hold_shift_to_see_more_info')]);
      } else {
        tooltip.insert(1, [Text.translatable('tooltip.createdelight.hold_shift')]);
        tooltip.insert(2, [Text.translatable(`tooltip.createdelight.shift_${id.split(':')[1]}`)]);
      }
    });
  });
}

/** @param {Internal.ModifyItemTooltipsKubeEvent} event @param {string[]} items */
function clearAddCtrlTooltip(event, items) {
  items.forEach((id) => {
    if (!cdItemExists(id)) return;
    event.modify(id, (tooltip) => {
      tooltip.clear();
      tooltip.add([Text.translate(`item.${id.split(':')[0]}.${id.split(':')[1]}`)]);
      if (!cdCtrl()) {
        tooltip.insert(1, [Text.translatable('tooltip.createdelight.hold_ctrl_to_see_more_info')]);
      } else {
        tooltip.insert(1, [Text.translatable('tooltip.createdelight.hold_ctrl')]);
        tooltip.insert(2, [Text.translatable(`tooltip.createdelight.ctrl_${id.split(':')[1]}`)]);
      }
    });
  });
}

/** @param {Internal.ModifyItemTooltipsKubeEvent} event @param {string[]} items */
function addCtrlTooltip(event, items) {
  items.forEach((id) => {
    if (!cdItemExists(id)) return;
    event.modify(id, (tooltip) => {
      if (!cdCtrl()) {
        tooltip.insert(1, [Text.translatable('tooltip.createdelight.hold_ctrl_to_see_more_info')]);
      } else {
        tooltip.insert(1, [Text.translatable('tooltip.createdelight.hold_ctrl')]);
        tooltip.insert(2, [Text.translatable(`tooltip.createdelight.ctrl_${id.split(':')[1]}`)]);
      }
    });
  });
}

/** @param {Internal.ModifyItemTooltipsKubeEvent} event @param {string[]} items */
function clearAddShiftCtrlTooltip(event, items) {
  items.forEach((id) => {
    if (!cdItemExists(id)) return;
    event.modify(id, (tooltip) => {
      tooltip.clear();
      tooltip.add([Text.translate(`item.${id.split(':')[0]}.${id.split(':')[1]}`)]);
      if (!cdCtrl()) {
        tooltip.insert(1, [Text.translatable('tooltip.createdelight.hold_ctrl_to_see_more_info')]);
      } else {
        tooltip.insert(1, [Text.translatable('tooltip.createdelight.hold_ctrl')]);
        tooltip.insert(2, [Text.translatable(`tooltip.createdelight.ctrl_${id.split(':')[1]}`)]);
      }
      if (!cdShift()) {
        tooltip.insert(1, [Text.translatable('tooltip.createdelight.hold_shift_to_see_more_info')]);
      } else {
        tooltip.insert(1, [Text.translatable('tooltip.createdelight.hold_shift')]);
        tooltip.insert(2, [Text.translatable(`tooltip.createdelight.shift_${id.split(':')[1]}`)]);
      }
    });
  });
}

// Air 数值来自运行时 NBT，TooltipActionBuilder 阶段拿不到 item，
// 因此改由 dynamicTooltips 提供 event.item（注册必须在脚本加载期完成）。
function addAir(items) {
  ItemEvents.dynamicTooltips('createdelightcore:air_tooltip', (e) => {
    const item = e.item;
    if (item == null) return;
    const id = String(item.id);
    if (!items.includes(id)) return;
    let air = 0;
    try {
      air = parseInt(String(item.nbt?.Air));
      if (isNaN(air)) air = 0;
    } catch (err) {
      air = 0;
    }
    e.add(Text.translate('tooltip.createdelight.air', air));
  });
}

// 在本文件加载期注册，避免 tool_tip.js 因字母序在前而调用到未定义的 addAir
addAir([
  'create:netherite_backtank',
  'create:copper_backtank',
  'create_jetpack:jetpack',
  'create_jetpack:netherite_jetpack',
]);
