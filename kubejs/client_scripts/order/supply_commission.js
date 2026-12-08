ItemEvents.modifyTooltips((e) => {
  global.Order.supplyCatalog.forEach((entry) => {
    // 1.21 里部分 CDR 时期的物品已不存在（如 iceandfire:myrmex_desert_resin）
    if (!cdItemExists(entry.item)) return;
    e.modify(entry.item, (tooltip) => {
      tooltip.add([
        Text.translate(
          'tooltip.createdelight.supply_commission.catalog',
          Text.translate(`tooltip.createdelight.order_draft.seal.${entry.race}`)
        ),
      ]);
      tooltip.add([Text.translate('tooltip.createdelight.supply_commission.batch', entry.count)]);
      tooltip.add([
        Text.translate(
          'tooltip.createdelight.supply_commission.cost',
          entry.tickets,
          global.MoneyUtil.convertBaseValueToString(entry.money)
        ),
      ]);
      tooltip.add([
        Text.translate('tooltip.createdelight.supply_commission.lead_time', entry.days),
      ]);
      tooltip.add([Text.translate('tooltip.createdelight.supply_commission.unlock').darkGray()]);
    });
  });
});

cdViewerInformation('item', (e) => {
  global.Order.supplyCatalog.forEach((entry) => {
    e.addItem(entry.item, Text.translate('jei.createdelight.supply_commission.catalog'));
  });
  e.addItem(
    'createdelightcore:supply_commission_table',
    Text.translate('jei.createdelight.supply_commission.table')
  );
});
