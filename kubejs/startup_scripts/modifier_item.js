(() => {
  const ArrayList = Java.loadClass('java.util.ArrayList');
  const BuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
  const DataComponents = Java.loadClass('net.minecraft.core.component.DataComponents');
  const FoodBuilder = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder');
  const FoodConstants = Java.loadClass('net.minecraft.world.food.FoodConstants');
  const FoodProperties = Java.loadClass('net.minecraft.world.food.FoodProperties');
  const Optional = Java.loadClass('java.util.Optional');
  const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');

  ItemEvents.modification((event) => {
    /**
     * Constructs a fresh FoodProperties directly instead of using KubeJS 7's FoodBuilder.
     * That avoids both FoodBuilder's double saturation scaling (`saturation()` already holds
     * `2 * nutrition * mod`, which build() passes into saturationByModifier again) and
     * CreateCafe's PossibleEffect lambdas reading unloaded SERVER configs during startup.
     */
    function updateFood(id, opts) {
      if (!global.itemExists(id)) {
        return;
      }

      event.modify(id, (item) => {
        let oldFood = item.getComponentMap().get(DataComponents.FOOD);
        let nutrition =
          opts.nutrition !== undefined ? opts.nutrition : oldFood ? oldFood.nutrition() : 0;
        let saturation =
          opts.saturation !== undefined ? opts.saturation : oldFood ? oldFood.saturation() : 0;
        let canAlwaysEat =
          opts.canAlwaysEat !== undefined
            ? Boolean(opts.canAlwaysEat)
            : oldFood
              ? oldFood.canAlwaysEat()
              : false;
        let eatSeconds = opts.fastToEat ? 0.8 : oldFood ? oldFood.eatSeconds() : 1.6;
        let usingConvertsTo = oldFood ? oldFood.usingConvertsTo() : Optional.empty();

        let removeSet = new Set(opts.removeEffects || []);
        let newEffects = new ArrayList();

        if (oldFood) {
          let oldEffects = oldFood.effects();
          let i;
          let pe;
          let effId;
          for (i = 0; i < oldEffects.size(); i++) {
            pe = oldEffects.get(i);
            if (removeSet.size > 0) {
              effId = null;
              try {
                effId = String(pe.effect().getEffect().getRegisteredName());
              } catch (err) {
                // CreateCafe ModFoods wraps index 0 of ICED_COFFEE_DRINK / FLAVOR with
                // CafeConfig.effectDuration.get() before SERVER configs are loaded.
                if (opts.dropFirstUnloadedEffect && i === 0) {
                  continue;
                }
                newEffects.add(pe);
                continue;
              }
              if (removeSet.has(effId)) {
                continue;
              }
            }
            newEffects.add(pe);
          }
        }

        let addList = opts.addEffects || [];
        if (addList.length > 0) {
          let effectBuilder = new FoodBuilder();
          addList.forEach(([effectId, durationSeconds, amplifier, probability]) => {
            if (!global.effectExists(effectId)) {
              return;
            }

            effectBuilder.effect(
              ResourceLocation.parse(effectId),
              Math.max(1, Math.round(20 * durationSeconds)),
              amplifier,
              probability
            );
          });
          newEffects.addAll(effectBuilder.build().effects());
        }

        item.setFood(
          new FoodProperties(
            nutrition,
            saturation,
            canAlwaysEat,
            eatSeconds,
            usingConvertsTo,
            newEffects
          )
        );
      });
    }

    function fireResistance(id) {
      if (!global.itemExists(id)) {
        return;
      }

      event.modify(id, (item) => {
        item.setFireResistant();
      });
    }

    function foodFastToEat(id) {
      updateFood(id, { fastToEat: true });
    }

    function foodHungers(id, hunger, saturation) {
      const targetHunger = hunger || 3;
      const targetSaturation = saturation || 0.5;
      const truncatedHunger = Math.trunc(targetHunger);
      updateFood(id, {
        nutrition: truncatedHunger,
        saturation: FoodConstants.saturationByModifier(
          truncatedHunger,
          targetSaturation / targetHunger
        ),
      });
    }

    function foodEffects(id, effectId, duration, strength, probability) {
      if (!global.itemExists(id) || !global.effectExists(effectId)) {
        return;
      }

      const durationSeconds = duration === undefined ? 10 : duration;
      const amplifier = strength === undefined ? 0 : strength;
      const chance = probability === undefined ? 1 : probability;
      updateFood(id, {
        addEffects: [[effectId, durationSeconds, amplifier, chance]],
      });
    }

    function removeEffects(id, effectId) {
      if (!global.itemExists(id) || !global.effectExists(effectId)) {
        return;
      }

      updateFood(id, { removeEffects: [effectId] });
    }

    function replaceFoodEffect(id, oldEffectId, newEffectId, duration, strength, probability) {
      if (!global.itemExists(id) || !global.effectExists(newEffectId)) {
        return;
      }

      const durationSeconds = duration === undefined ? 10 : duration;
      const amplifier = strength === undefined ? 0 : strength;
      const chance = probability === undefined ? 1 : probability;
      updateFood(id, {
        removeEffects: [oldEffectId],
        addEffects: [[newEffectId, durationSeconds, amplifier, chance]],
      });
    }

    function maxDamageChange(id, maxDamage) {
      if (!global.itemExists(id)) {
        return;
      }

      event.modify(id, (item) => {
        item.setMaxDamage(maxDamage);
      });
    }

    function maxStackSizeChange(id, maxStackSize) {
      if (!global.itemExists(id)) {
        return;
      }

      event.modify(id, (item) => {
        item.setMaxStackSize(maxStackSize);
      });
    }

    function redTeaEffect(
      id,
      polyphenolsDuration,
      polyphenolsStrength,
      soberDuration,
      thickDuration
    ) {
      const addEffects = [
        ['youkaishomecoming:tea_polyphenols', polyphenolsDuration, polyphenolsStrength, 1],
      ];
      if (soberDuration !== undefined) {
        addEffects.push(['youkaishomecoming:sober', soberDuration, 0, 1]);
      }
      if (thickDuration !== undefined) {
        addEffects.push(['youkaishomecoming:thick', thickDuration, 0, 1]);
      }
      updateFood(id, {
        removeEffects: ['farmersrespite:caffeinated'],
        addEffects: addEffects,
      });
    }

    function yellowTeaEffect(
      id,
      polyphenolsDuration,
      polyphenolsStrength,
      soberDuration,
      smoothingDuration
    ) {
      const addEffects = [
        ['youkaishomecoming:tea_polyphenols', polyphenolsDuration, polyphenolsStrength, 1],
      ];
      if (soberDuration !== undefined) {
        addEffects.push(['youkaishomecoming:sober', soberDuration, 0, 1]);
      }
      if (smoothingDuration !== undefined) {
        addEffects.push(['youkaishomecoming:smoothing', smoothingDuration, 0, 1]);
      }
      updateFood(id, {
        removeEffects: ['minecraft:resistance'],
        addEffects: addEffects,
      });
    }

    function greenTeaEffect(
      id,
      polyphenolsDuration,
      polyphenolsStrength,
      soberDuration,
      hasteDuration
    ) {
      const addEffects = [
        ['youkaishomecoming:tea_polyphenols', polyphenolsDuration, polyphenolsStrength, 1],
      ];
      if (soberDuration !== undefined) {
        addEffects.push(['youkaishomecoming:sober', soberDuration, 0, 1]);
      }
      if (hasteDuration !== undefined) {
        addEffects.push(['minecraft:haste', hasteDuration, 0, 1]);
      }
      updateFood(id, {
        removeEffects: ['minecraft:haste'],
        addEffects: addEffects,
      });
    }

    const preferredCaffeineEffect = global.effectExists('farmersrespite:caffeinated')
      ? 'farmersrespite:caffeinated'
      : global.effectExists('youkaishomecoming:caffeinated')
        ? 'youkaishomecoming:caffeinated'
        : 'createcafe:caffeinated';

    function coffeeEffect(id, caffeinatedDuration, caffeinatedStrength, soberDuration) {
      const addEffects = [[preferredCaffeineEffect, caffeinatedDuration, caffeinatedStrength, 1]];
      if (soberDuration !== undefined) {
        addEffects.push(['youkaishomecoming:sober', soberDuration, 0, 1]);
      }
      updateFood(id, {
        removeEffects: [
          'createcafe:caffeinated',
          'youkaishomecoming:caffeinated',
          'farmersrespite:caffeinated',
          'youkaishomecoming:sober',
        ],
        addEffects: addEffects,
        dropFirstUnloadedEffect: id.startsWith('createcafe:'),
      });
    }

    // 耐久修改
    [
      ['butchercraft:apron', 240],
      ['butchercraft:gloves', 225],
      ['butchercraft:mask', 165],
      ['butchercraft:boots', 195],
      ['bakeries:bread_knife', 100],
    ].forEach(([id, maxDamage]) => maxDamageChange(id, maxDamage));

    // 最大堆叠修改
    [
      'ends_delight:chorus_fruit_popsicle',
      'youkaishomecoming:milk_popsicle',
      'youkaishomecoming:big_popsicle',
    ].forEach((id) => maxStackSizeChange(id, 64));

    [
      'cosmopolitan:tricolored_ice_cream_sandwich',
      'cosmopolitan:enchanted_fruit_ice_cream',
      'cosmopolitan:classic_ice_cream',
      'cosmopolitan:peculiar_ice_cream',
      'neapolitan:mint_ice_cream',
      'cosmopolitan:carrot_ice_cream',
      'neapolitan:neapolitan_ice_cream',
      'collectorsreap:lime_ice_cream',
      'neapolitan:adzuki_ice_cream',
      'seasonals:pumpkin_ice_cream',
      'neapolitan:chocolate_ice_cream',
      'seasonals:beetroot_ice_cream',
      'neapolitan:strawberry_ice_cream',
      'seasonals:sweet_berry_ice_cream',
      'cosmopolitan:apple_ice_cream',
      'cosmopolitan:kabloom_ice_cream',
      'cosmopolitan:source_berry_ice_cream',
      'cosmopolitan:seasonal_ice_cream',
      'cosmopolitan:glow_berry_ice_cream',
      'neapolitan:banana_ice_cream',
      'neapolitan:vanilla_ice_cream',
      'collectorsreap:pomegranate_ice_cream',
    ].forEach((id) => maxStackSizeChange(id, 16));

    // 抗火
    [
      'createmetallurgy:raw_wolframite_block',
      'createmetallurgy:wolframite_ore',
      'createmetallurgy:raw_tungsten',
      'createmetallurgy:crushed_raw_tungsten',
      'createmetallurgy:dirty_tungsten_dust',
      'createmetallurgy:tungsten_dust',
    ].forEach((id) => fireResistance(id));

    // 食物修改为快速食用
    [
      'ends_delight:chorus_fruit_popsicle',
      'fruitsdelight:blueberry_muffin',
      'fruitsdelight:cranberry_muffin',
      'bakeries:cup_cake',
      'farmersrespite:rose_hip_pie_slice',
      'cosmopolitan:water_pie_slice',
    ].forEach((id) => foodFastToEat(id));

    // 食物饱食度修改
    // create:blaze_cake is already patched by Create-Delight-Core (ENABLE_BLAZE_CAKE_FOOD_PATCH).
    [
      ['vintagedelight:cheese_pizza_slice', 5, 3.5],
      ['ratatouille:cake_base', 7, 4.5],
      ['casualnessdelight:cooked_donkey_meat', 6, 4.5],
      ['casualnessdelight:donkey_burger', 10, 6],
      ['casualnessdelight:roast_gluten', 5, 3],
      ['casualnessdelight:raw_fried_dumpling', 9, 4.5],
      ['casualnessdelight:fried_dumpling', 10, 5],
      ['casualnessdelight:phantom_dumplings', 6, 2.5],
      ['casualnessdelight:bowl_of_paper_wrapped_fish', 6, 2.5],
      ['frycooks_delight:fried_potato', 6, 6],
      ['vintagedelight:oatmeal', 5, 2.5],
      ['casualnessdelight:fish_and_chips', 12, 6],
      ['casualnessdelight:fried_chicken_chip', 6, 4.5],
      ['casualnessdelight:bowl_of_fried_dumpling', 2.5, 2],
      ['create_confectionery:gingerbread_man', 6, 3.5],
      ['create_confectionery:gingerbread', 6, 3.5],
      ['vintagedelight:chocolate_nut_granola_bar', 5, 4],
      ['vintagedelight:fruity_granola_bar', 3, 2],
      ['vintagedelight:deluxe_granola_bar', 6, 6],
      ['cmr:frozen_cake', 10, 7],
      ['oceanic_delight:shrimp_chips', 4, 5.5],
      ['create:sweet_roll', 8, 6],
      ['alexscavesup:fiddlehead', 1, 0.5],
      ['createcafe:oreo_half', 5, 5],
      ['createcafe:oreo_crushed', 5, 2.5],
      ['createcafe:oreo', 12, 18],
      ['silentsdelight:sculk_sensor_tendril_roll', 12, 9.8],
      ['farmersdelight:kelp_roll', 12, 9.8],
      ['silentsdelight:sculk_sensor_tendril_roll_slice', 6, 4.8],
      ['farmersdelight:kelp_roll_slice', 6, 4.8],
      ['culturaldelights:chicken_roll', 12, 23],
      ['culturaldelights:chicken_roll_slice', 4, 8],
      ['culturaldelights:midori_roll', 7, 10],
      ['culturaldelights:midori_roll_slice', 2.5, 3],
      ['oceanic_delight:sea_pickle_roll', 10, 20],
      ['oceanic_delight:sea_pickle_roll_slice', 2.5, 5],
      ['alexscavesup:deep_sea_sushi_roll', 14, 26],
      ['youkaishomecoming:california_roll_slice', 7, 7],
      ['youkaishomecoming:rainbow_roll_slice', 10, 13],
      ['farmersrespite:rose_hip_pie_slice', 2.5, 3],
      ['cosmopolitan:water_pie_slice', 2, 1],
    ].forEach(([id, hunger, saturation]) => foodHungers(id, hunger, saturation));

    // 食物效果修改
    // create:blaze_cake is already patched by Create-Delight-Core.
    // create_central_kitchen:chocolate_cake_slice was removed in Create Central Kitchen 2.x.
    [
      ['culturaldelights:pufferfish_roll', 'minecraft:poison', 10],
      ['culturaldelights:chicken_roll', 'farmersdelight:nourishment', 30],
      ['culturaldelights:midori_roll', 'farmersdelight:nourishment', 30],
      ['oceanic_delight:sea_pickle_roll', 'farmersdelight:nourishment', 30],
      ['oceanic_delight:sea_pickle_roll', 'minecraft:water_breathing', 60],
      ['oceanic_delight:sea_pickle_roll_slice', 'minecraft:water_breathing', 60],
      ['alexscavesup:deep_sea_sushi_roll', 'farmersdelight:nourishment', 30],
      ['alexscavesup:deep_sea_sushi_roll', 'alexscavesup:deepsight', 60],
      ['silentsdelight:sculk_sensor_tendril_roll', 'farmersdelight:nourishment', 30],
      ['silentsdelight:sculk_sensor_tendril_roll', 'silentsdelight:warden_sense', 10],
      ['silentsdelight:sculk_sensor_tendril_roll_slice', 'silentsdelight:warden_sense', 10],
      ['farmersdelight:kelp_roll', 'farmersdelight:nourishment', 30],
      ['vintagedelight:surstromming', 'minecraft:nausea', 60, 2],
      ['culturaldelights:squid', 'minecraft:darkness', 6, 1],
      ['mynethersdelight:ghast_dough', 'minecraft:levitation', 6, 1],
      ['culturaldelights:pickle', 'farmersdelight:nourishment', 10, 1],
      ['culturaldelights:cut_pickle', 'farmersdelight:nourishment', 15, 1],
      ['casualnessdelight:raw_fried_dumpling', 'minecraft:nausea', 30, 2],
      ['cmr:frozen_cake', 'minecraft:slowness', 30, 2],
      ['cmr:frozen_cake', 'minecraft:strength', 30, 2],
      ['corn_delight:classic_corn_dog', 'minecraft:resistance', 10, 1],
      ['corn_delight:classic_corn_dog', 'minecraft:fire_resistance', 10, 1],
      ['create_confectionery:bar_of_caramel', 'alexscavesup:sugar_rush', 10, 0, 0.04],
      ['alexscavesup:frostmint', 'neapolitan:berserking', 60],
      ['alexscavesup:peppermint_powder', 'neapolitan:berserking', 60],
      ['alexscavesup:candy_cane', 'neapolitan:berserking', 45],
      ['createcafe:mint_iced_coffee', 'neapolitan:berserking', 60],
      ['abnormals_delight:mint_cake_slice', 'neapolitan:berserking'],
      ['alexscavesup:small_peppermint', 'neapolitan:berserking', 45],
      ['alexscavesup:large_peppermint', 'neapolitan:berserking', 120],
      ['alexscavesup:fiddlehead', 'minecraft:poison', 5, 0, 0.2],
      ['farmersrespite:rose_hip_pie_slice', 'minecraft:regeneration', 5],
      ['cosmopolitan:sunny_ice_cream_sandwich', 'collectorsreap:rebound', 80, 1],
      ['cosmopolitan:sunny_ice_cream_sandwich', 'neapolitan:vanilla_scent'],
    ].forEach(([id, effectId, duration, strength, probability]) =>
      foodEffects(id, effectId, duration, strength, probability)
    );

    // 紫颂果食物传送效果
    [
      'ends_delight:chorus_fruit_milk_tea',
      'ends_delight:bubble_tea',
      'ends_delight:chorus_cookie',
      'ends_delight:chorus_fruit_grain',
      'ends_delight:chorus_flower_pie',
      'ends_delight:chorus_flower_tea',
      'ends_delight:chorus_fruit_pie_slice',
      'cosmopolitan:chorus_fruit_popsicle_double',
    ].forEach((id) => foodEffects(id, 'fruitsdelight:chorus', 0.05));

    // 冰棍抗火效果
    [
      'youkaishomecoming:milk_popsicle',
      'fruitsdelight:hamimelon_popsicle',
      'fruitsdelight:kiwi_popsicle',
      'youkaishomecoming:big_popsicle',
      'mynethersdelight:tear_popsicle',
      'farmersdelight:melon_popsicle',
      'ends_delight:chorus_fruit_popsicle',
      'casualnessdelight:green_tongue',
      'collectorsreap:lime_popsicle',
      'cosmopolitan:berry_popsicle',
      'cosmopolitan:gamblers_popsicle',
    ].forEach((id) => foodEffects(id, 'minecraft:fire_resistance', 10));

    [
      'cosmopolitan:berry_popsicle_double',
      'cosmopolitan:chorus_fruit_popsicle_double',
      'cosmopolitan:lime_popsicle_double',
    ].forEach((id) => foodEffects(id, 'minecraft:fire_resistance', 20));

    // 发光鱿鱼与软糖、鱼籽效果替换（仅在新效果已注册时移除旧效果）
    [
      ['culturaldelights:glow_squid', 'minecraft:glowing', 'minecraft:glowing', 6, 1, 1],
      [
        'collectorsreap:lime_gummy',
        'collectorsreap:corrosion',
        'collectorsreap:corrosion',
        10,
        2,
        1,
      ],
      [
        'collectorsreap:pomegranate_gummy',
        'collectorsreap:volatility',
        'collectorsreap:volatility',
        10,
        2,
        1,
      ],
      ['collectorsreap:apple_gummy', 'farmersdelight:comfort', 'cosmopolitan:exuberant', 10, 2, 1],
      ['collectorsreap:glow_berry_gummy', 'minecraft:glowing', 'cosmopolitan:tracer', 10, 2, 1],
      ['collectorsreap:melon_gummy', 'minecraft:absorption', 'minecraft:regeneration', 10, 2, 1],
      [
        'collectorsreap:vanilla_gummy',
        'neapolitan:vanilla_scent',
        'neapolitan:vanilla_scent',
        10,
        2,
        1,
      ],
      ['collectorsreap:adzuki_gummy', 'neapolitan:harmony', 'neapolitan:harmony', 10, 2, 1],
      [
        'oceanic_delight:salmon_eggs',
        'minecraft:conduit_power',
        'minecraft:conduit_power',
        10,
        0,
        0.3,
      ],
    ].forEach(([id, oldEffectId, newEffectId, duration, strength, probability]) =>
      replaceFoodEffect(id, oldEffectId, newEffectId, duration, strength, probability)
    );

    removeEffects('collectorsreap:pumpkin_gummy', 'minecraft:saturation');

    // 奥利奥效果
    [
      'minecraft:speed',
      'minecraft:regeneration',
      'minecraft:resistance',
      'minecraft:fire_resistance',
      'minecraft:absorption',
    ].forEach((effectId) => foodEffects('createcafe:oreo', effectId, 20, 1, 1));

    // 逆天饱和效果修改
    removeEffects('bakeries:whole_wheat_bagel', 'minecraft:saturation');
    [
      'cosmopolitan:mashed_potato',
      'cosmopolitan:mashed_potato_cone',
      'youkaishomecoming:shinnko_maki',
      'youkaishomecoming:kappa_maki',
      'youkaishomecoming:tekka_maki',
      'youkaishomecoming:egg_futomaki',
      'youkaishomecoming:salmon_futomaki',
      'youkaishomecoming:rainbow_futomaki',
    ].forEach((id) =>
      replaceFoodEffect(id, 'minecraft:saturation', 'farmersdelight:nourishment', 30, 0, 1)
    );

    // 咖啡效果
    [
      ['createcafe:strawberry_iced_coffee', 600, 0, 600],
      ['createcafe:vanilla_iced_coffee', 600, 0, 600],
      ['createcafe:mint_iced_coffee', 600, 0, 600],
      ['createcafe:caramel_iced_coffee', 600, 0, 600],
      ['createcafe:banana_iced_coffee', 600, 0, 600],
      ['createcafe:iced_coffee', 150, 2, 150],
      ['createcafe:iced_coffee_milk', 300, 1, 300],
      ['youkaishomecoming:coffee_mochi', 150, 0, 150],
      ['trailandtales_delight:ancient_coffee', 300, 1, 300],
      ['youkaishomecoming:americano', 150, 0, 150],
      ['youkaishomecoming:espresso', 300, 2, 300],
      ['youkaishomecoming:ristretto', 300, 3, 300],
      ['youkaishomecoming:affogato', 300, 2, 300],
      ['youkaishomecoming:con_panna', 300, 3, 300],
      ['youkaishomecoming:macchiato', 300, 2, 300],
      ['youkaishomecoming:cappuccino', 300, 2, 300],
      ['youkaishomecoming:latte', 300, 2, 300],
      ['youkaishomecoming:mocha', 300, 2, 300],
      ['createcafe:coffee_fruit', 10, 0],
      ['createcafe:coffee_beans', 10, 0],
      ['createcafe:roasted_coffee_beans', 20, 0, 20],
      ['createcafe:coffee_grounds', 30, 0, 30],
      ['farmersrespite:coffee_cake_slice', 150, 0, 150],
    ].forEach(([id, duration, strength, soberDuration]) =>
      coffeeEffect(id, duration, strength, soberDuration)
    );

    // FR 3.0.1 non-food RespiteDrinkItems (and 3 drinks with edible FR food components):
    // attach always-edible zero-nutrition FoodProperties BEFORE the tea effect blocks so ONLY
    // these 6 FR drinks get canAlwaysEat=true; RespiteDrinkItem.affectConsumer() still fires
    // natively alongside DataComponents.FOOD, and red/yellow/greenTeaEffect preserve oldFood=true.
    if (global.hasMod('farmersrespite')) {
      [
        'farmersrespite:green_tea',
        'farmersrespite:yellow_tea',
        'farmersrespite:black_tea',
        'farmersrespite:coffee',
        'farmersrespite:rose_hip_tea',
        'farmersrespite:dandelion_tea',
      ].forEach((id) => {
        updateFood(id, {
          nutrition: 0,
          saturation: 0,
          canAlwaysEat: true,
        });
      });
    }

    // 红茶效果
    [
      ['farmersrespite:black_tea', 60, 0, 60, 30],
      ['collectorsreap:pomegranate_black_tea', 60, 0, 60, 30],
      ['collectorsreap:black_tea_gummy', 20, 2, 20, 10],
      ['ends_delight:chorus_fruit_milk_tea', 45, 0, 45, 20],
      ['ends_delight:bubble_tea', 45, 0, 45, 20],
      ['fruitsdelight:mango_tea', 45, 0, 45, 20],
      ['createcafe:banana_milk_tea', 45, 0, 45, 20],
      ['createcafe:cherry_milk_tea', 45, 0, 45, 20],
      ['createcafe:strawberry_milk_tea', 45, 0, 45, 20],
      ['createcafe:mango_milk_tea', 45, 0, 45, 20],
      ['createcafe:peach_milk_tea', 45, 0, 45, 20],
      ['createcafe:blueberry_milk_tea', 45, 0, 45, 20],
      ['createcafe:sweetberry_milk_tea', 45, 0, 45, 20],
      ['createcafe:avocado_milk_tea', 45, 0, 45, 20],
      ['createcafe:vanilla_milk_tea', 45, 0, 45, 20],
      ['createcafe:oreo_milk_tea', 45, 0, 45, 20],
      ['createcafe:pomegranate_milk_tea', 45, 0, 45, 20],
    ].forEach(([id, duration, strength, soberDuration, thickDuration]) =>
      redTeaEffect(id, duration, strength, soberDuration, thickDuration)
    );

    updateFood('farmersrespite:black_cod', {
      removeEffects: ['farmersrespite:caffeinated'],
      addEffects: [['youkaishomecoming:thick', 30, 0, 1]],
    });

    // 乌龙茶效果
    [
      ['farmersrespite:yellow_tea', 60, 0, 60, 30],
      ['trailandtales_delight:torchflower_tea', 45, 0, 45, 20],
      ['trailandtales_delight:cherry_petal_tea', 45, 0, 45, 20],
      ['fruitsdelight:hawberry_tea', 45, 0, 45, 20],
      ['fruitsdelight:peach_tea', 45, 0, 45, 20],
      ['createcafe:lychee_milk_tea', 45, 0, 45, 20],
      ['createcafe:pumpkin_milk_tea', 45, 0, 45, 20],
      ['createcafe:kiwi_milk_tea', 45, 0, 45, 20],
      ['createcafe:orange_milk_tea', 45, 0, 45, 20],
      ['createcafe:persimmon_milk_tea', 45, 0, 45, 20],
      ['createcafe:durian_milk_tea', 45, 0, 45, 20],
      ['collectorsreap:yellow_tea_gummy', 20, 2, 20, 10],
    ].forEach(([id, duration, strength, soberDuration, smoothingDuration]) =>
      yellowTeaEffect(id, duration, strength, soberDuration, smoothingDuration)
    );

    // 绿茶效果
    [
      ['farmersrespite:green_tea', 60, 1, 60, 30],
      ['collectorsreap:lime_green_tea', 45, 0, 45, 20],
      ['fruitsdelight:mangosteen_tea', 45, 0, 45, 20],
      ['trailandtales_delight:pitcher_plant_tea', 45, 0, 45, 20],
      ['fruitsdelight:lychee_cherry_tea', 45, 0, 45, 20],
      ['createcafe:lemon_milk_tea', 45, 0, 45, 20],
      ['createcafe:fig_milk_tea', 45, 0, 45, 20],
      ['createcafe:grape_milk_tea', 45, 0, 45, 20],
      ['createcafe:pineapple_milk_tea', 45, 0, 45, 20],
      ['createcafe:apple_milk_tea', 45, 0, 45, 20],
      ['createcafe:blood_orange_milk_tea', 45, 0, 45, 20],
      ['createcafe:watermelon_milk_tea', 45, 0, 45, 20],
      ['createcafe:lime_milk_tea', 45, 0, 45, 20],
      ['cavedelight:fiddlehead_tea', 45, 0, 45, 20],
      ['farmersrespite:green_tea_cookie', 20, 0, 20, 10],
    ].forEach(([id, duration, strength, soberDuration, hasteDuration]) =>
      greenTeaEffect(id, duration, strength, soberDuration, hasteDuration)
    );

    updateFood('collectorsreap:green_tea_gummy', {
      removeEffects: ['minecraft:haste'],
      addEffects: [
        ['youkaishomecoming:tea_polyphenols', 20, 2, 1],
        ['youkaishomecoming:sober', 20, 0, 1],
        ['minecraft:haste', 10, 2, 1],
      ],
    });

    // 合成后返还酒瓶
    if (global.itemExists('vinery:wine_bottle')) {
      let wineBottle = BuiltInRegistries.ITEM.get(ResourceLocation.parse('vinery:wine_bottle'));
      [
        'nethervinery:blazewine_pinot',
        'nethervinery:netherite_nectar',
        'nethervinery:ghastly_grenache',
        'nethervinery:lava_fizz',
        'nethervinery:nether_fizz',
        'nethervinery:improved_lava_fizz',
        'nethervinery:improved_nether_fizz',
        'vinery:apple_juice',
        'vinery:mead',
        'vinery:apple_cider',
        'vinery:apple_wine',
        'vinery:mellohi_wine',
        'vinery:glowing_wine',
        'vinery:solaris_wine',
        'vinery:noir_wine',
        'vinery:red_wine',
        'vinery:strad_wine',
        'vinery:cherry_wine',
        'vinery:cristel_wine',
        'vinery:creepers_crush',
        'vinery:kelp_cider',
        'vinery:lilitu_wine',
        'vinery:jo_special_mixture',
        'vinery:eiswein',
        'vinery:aegis_wine',
        'vinery:bolvar_wine',
        'vinery:chorus_wine',
        'vinery:villagers_fright',
        'vinery:clark_wine',
        'vinery:magnetic_wine',
        'vinery:stal_wine',
        'vinery:chenet_wine',
        'vinery:bottle_mojang_noir',
        'vinery:jellie_wine',
      ].forEach((id) => {
        if (!global.itemExists(id)) {
          return;
        }

        event.modify(id, (item) => {
          item.setCraftingRemainder(wineBottle);
        });
      });
    }
  });
})();
