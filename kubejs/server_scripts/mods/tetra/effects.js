// Tetra 主手效果的服务端逻辑 —— 移植自 CDR 的 server_scripts/Tetra/effect/*.js。
// 1.21.1 / Tetra 7.0 适配说明：
//   - LivingHurtEvent -> EntityEvents.beforeHurt，伤害读写用 newDamage / setNewDamage；
//   - 效果命名空间统一为 createdelightcore（与已移植的 stat_bar / materials 对齐）；
//   - frozen / irradiation 改由 data/tetra/item_effects 数据驱动，这里不重复处理；
//     注意两者与参考包语义不同（见下方"已知差异"）；
//   - charge 依赖 1.20.1 的 Capability 能量系统，目标没有对应实现，暂不移植；
//   - 延缓（forstall）冷却用内存 Map，冷却归零时通过 kubejs_player_playsound 通道给自己播提示音；
//   - 整个文件做整体 try/catch，任何一步不兼容都不会拖垮 server_scripts 加载。
//
// 已知差异（对齐参考包时记录，未强行改写）：
//   - frozen：参考包按效果等级设置自定义冻结 ticks；本包数据文件固定为缓慢 II + 虚弱 II 100 tick，不随等级缩放。
//   - irradiation：参考包是"持有时每 30 秒给自己叠辐射"，本包数据文件是"命中时给目标上辐射"。
//     若要回归参考包语义，需把 irradiate 逻辑搬回这里的 tick 循环，并清空数据文件的 outcome。
//
// 注意：常量与工具函数必须声明在脚本最外层，KubeJS 7（Rhino）不允许在顶层 if/try 块内用 const，
// 否则会报 "redeclaration of var"。

const EFFECT_NS = 'createdelightcore';
const forstallCooldown = new Map();

const levelOf = (stack, key) => {
  try {
    return global.TetraUtil.getEffectLevel(stack, `${EFFECT_NS}:${key}`);
  } catch (err) {
    return 0;
  }
};
const efficiencyOf = (stack, key) => {
  try {
    return global.TetraUtil.getEffectEfficiency(stack, `${EFFECT_NS}:${key}`);
  } catch (err) {
    return 0;
  }
};
const hasEffect = (stack, key) => {
  try {
    return global.TetraUtil.itemHasEffect(stack, `${EFFECT_NS}:${key}`);
  } catch (err) {
    return false;
  }
};

try {
  if (global.hasMod('tetra') && global.TetraUtil != null) {
    EntityEvents.beforeHurt((event) => {
      try {
        var player = event.source == null ? null : event.source.player;
        if (player == null || !player.player) return;
        var item = player.mainHandItem;
        if (item == null || item.empty) return;

        // 压制：按目标当前生命百分比追加伤害（参考包对间接伤害不生效）
        if (!event.source.indirect && hasEffect(item, 'overwhelm')) {
          var level = levelOf(item, 'overwhelm');
          event.setNewDamage(event.newDamage + (event.entity.health * level) / 100);
        }

        // 龙类压制：对对应属性的龙追加伤害（参考包这里没有间接伤害限制）
        var type = String(event.entity.type);
        ['ice', 'fire', 'lightning'].forEach((dragonType) => {
          var key = `${dragonType}_dragon_restraint`;
          if (type == `iceandfire:${dragonType}_dragon` && hasEffect(item, key)) {
            event.setNewDamage(event.newDamage + levelOf(item, key));
          }
        });

        // 生命汲取：按伤害比例回复
        if (hasEffect(item, 'life_drain')) {
          player.heal((levelOf(item, 'life_drain') / 100) * event.newDamage);
        }

        // 延缓：冷却结束后的第一击按等级倍率结算，随后重新进入冷却
        if (hasEffect(item, 'forstall')) {
          var uuid = String(player.uuid);
          if ((forstallCooldown.get(uuid) || 0) <= 0) {
            event.setNewDamage(event.newDamage * levelOf(item, 'forstall'));
          }
          forstallCooldown.set(uuid, efficiencyOf(item, 'forstall') * 20);
        }
      } catch (err) {
        console.warn('[CD-Port] Tetra 命中效果结算失败：' + err);
      }
    });

    // 延缓冷却递减；冷却归零时给自己播一声提示（参考包行为）
    PlayerEvents.tick((event) => {
      if (forstallCooldown.size === 0) return;
      const player = event.player;
      if (player == null) return;
      const uuid = String(player.uuid);
      const count = forstallCooldown.get(uuid);
      if (count == null) return;
      if (count <= 1) {
        forstallCooldown.delete(uuid);
        player.sendData('kubejs_player_playsound', { soundEvent: 'minecraft:block.chain.place' });
      } else {
        forstallCooldown.set(uuid, count - 1);
      }
    });

    // 纤维增殖：击杀村民额外掉落龙筋
    EntityEvents.drops((event) => {
      try {
        if (String(event.entity.type) != 'minecraft:villager') return;
        var player = event.source == null ? null : event.source.player;
        if (player == null || !player.player) return;
        var item = player.mainHandItem;
        if (item == null || item.empty || !hasEffect(item, 'fiber_proliferation')) return;

        var level = levelOf(item, 'fiber_proliferation');
        var efficiency = efficiencyOf(item, 'fiber_proliferation');
        if (efficiency <= 0) return;
        event.addDrop(`${efficiency}x tetra:dragon_sinew`, level / 100);
      } catch (err) {
        console.warn('[CD-Port] Tetra 掉落效果结算失败：' + err);
      }
    });
  }
} catch (err) {
  console.warn('[CD-Port] Tetra effects.js 初始化失败：' + err);
}
