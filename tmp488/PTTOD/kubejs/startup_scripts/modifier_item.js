// NOTE: All entries retained below are already pre-guarded in main:kubejs/startup_scripts/modifier_item.js
// via global.itemExists / global.effectExists (and coffeeEffect prefers farmersrespite:caffeinated when present).
// Retained here solely as an unverified missing-mod / unregistered-item reference checklist from PR #293.

ItemEvents.modification(e => {
    /**
     * 
     * @param {Internal.Item} food 
     * @param {number} [hunger] 饥饿值,默认为3
     * @param {number} [saturation] 饱和度,默认为0.5,固定递进为0.5
     */
    let food_hungers = function (food, hunger, saturation) {
        hunger = hunger || 3
        saturation = saturation || 0.5
        e.modify(food, item => {
            item.foodProperties = food => {
                food.hunger(hunger)
                food.saturation(saturation / hunger)
            }
        })
    }
    /**
     * 
     * @param {Internal.Ingredient_} food 
     * @param {Special.MobEffect} effect 
     * @param {number} [duration] 以s为单位,若不填则默认为10s
     * @param {number} [strength] 实际值为strength+1,若不填则默认为0
     * @param {number} [probability] 概率,若不填则默认为1
     */
    let food_effects = function (food, effect, duration, strength, probability) {
        duration = duration || 10
        strength = strength || 0
        probability = probability || 1
        e.modify(food, item => {
            item.foodProperties = food => {
                food.effect(effect, 20 * duration, strength, probability)
            }
        })
    }
    /**
     * 
     * @param {Internal.Ingredient_} food 
     * @param {Special.MobEffect} effect 
     */
    let remove_effects = function (food, effect) {
        e.modify(food, item => {
            item.foodProperties = food => {
                food.removeEffect(effect)
            }
        })
    }
    /**
     * 
     * @param {Internal.Ingredient_} item 
     * @param {number} maxStackSize 最大堆叠数,默认为64
     */
    let maxStackSize_change = function (item, maxStackSize) {
        e.modify(item, item => {
            item.maxStackSize = maxStackSize
        })
    }

    let red_tea_effect = function (food, polyphenols_duration, polyphenols_strength, sober_duration, thick_duration) {
        e.modify(food, item => {
            item.foodProperties = food => {
                food.removeEffect("farmersrespite:caffeinated")
                food.effect("youkaishomecoming:tea_polyphenols", 20 * polyphenols_duration, polyphenols_strength, 1)
                if (sober_duration !== undefined) {
                    food.effect("youkaishomecoming:sober", 20 * sober_duration, 0, 1)
                }
                if (thick_duration !== undefined) {
                    food.effect("youkaishomecoming:thick", 20 * thick_duration, 0, 1)
                }
            }
        })
    }
    let yellow_tea_effect = function (food, polyphenols_duration, polyphenols_strength, sober_duration, smoothing_duration) {
        e.modify(food, item => {
            item.foodProperties = food => {
                food.removeEffect("minecraft:resistance")
                food.effect("youkaishomecoming:tea_polyphenols", 20 * polyphenols_duration, polyphenols_strength, 1)
                if (sober_duration !== undefined) {
                    food.effect("youkaishomecoming:sober", 20 * sober_duration, 0, 1)
                }
                if (smoothing_duration !== undefined) {
                    food.effect("youkaishomecoming:smoothing", 20 * smoothing_duration, 0, 1)
                }
            }
        })
    }
    let green_tea_effect = function (food, polyphenols_duration, polyphenols_strength, sober_duration, haste_duration) {
        e.modify(food, item => {
            item.foodProperties = food => {
                food.removeEffect("minecraft:haste")
                food.effect("youkaishomecoming:tea_polyphenols", 20 * polyphenols_duration, polyphenols_strength, 1)
                if (sober_duration !== undefined) {
                    food.effect("youkaishomecoming:sober", 20 * sober_duration, 0, 1)
                }
                if (haste_duration !== undefined) {
                    food.effect("minecraft:haste", 20 * haste_duration, 0, 1)
                }
            }
        })
    }
    let coffee_effect = function (food, caffeinated_duration, caffeinated_strength, sober_duration) {
        e.modify(food, item => {
            item.foodProperties = food => {
                food.removeEffect("createcafe:caffeinated")
                food.removeEffect("youkaishomecoming:caffeinated")
                food.removeEffect("youkaishomecoming:sober")
                food.effect("farmersrespite:caffeinated", 20 * caffeinated_duration, caffeinated_strength, 1)
                if (sober_duration !== undefined) {
                    food.effect("youkaishomecoming:sober", 20 * sober_duration, 0, 1)
                }
            }
        })
    }

    // 最大堆叠修改（未安装模组）
    [
        "cosmopolitan:tricolored_ice_cream_sandwich",
        "cosmopolitan:enchanted_fruit_ice_cream",
        "cosmopolitan:classic_ice_cream",
        "cosmopolitan:peculiar_ice_cream",
        "cosmopolitan:carrot_ice_cream",
        "seasonals:pumpkin_ice_cream",
        "seasonals:beetroot_ice_cream",
        "seasonals:sweet_berry_ice_cream",
        "cosmopolitan:apple_ice_cream",
        "cosmopolitan:kabloom_ice_cream",
        "cosmopolitan:source_berry_ice_cream",
        "cosmopolitan:seasonal_ice_cream",
        "cosmopolitan:glow_berry_ice_cream"
    ].forEach(item => {
        maxStackSize_change(item, 16)
    })

    // 食物饱食度修改（未安装模组 / 1.21.1 未注册项）
    food_hungers("casualness_delight:fried_dumpling", 10, 5)
    food_hungers("frycooks_delight:fried_potato", 6, 6)
    food_hungers("casualness_delight:bowl_of_fried_dumpling", 2.5, 2)
    food_hungers("oceanic_delight:shrimp_chips", 4, 5.5)
    food_hungers('oceanic_delight:sea_pickle_roll', 10, 20)
    food_hungers('oceanic_delight:sea_pickle_roll_slice', 2.5, 5)

    // 食物效果修改（未安装模组）
    food_effects('oceanic_delight:sea_pickle_roll', "farmersdelight:nourishment", 30)
    food_effects('oceanic_delight:sea_pickle_roll', "minecraft:water_breathing", 60)
    food_effects('oceanic_delight:sea_pickle_roll_slice', "minecraft:water_breathing", 60)

    // 紫颂果食物传送效果（未安装模组）
    food_effects("cosmopolitan:chorus_fruit_popsicle_double", "fruitsdelight:chorus", 0.05)

    // 冰棍抗火效果（未安装模组）
    food_effects('cosmopolitan:berry_popsicle', "minecraft:fire_resistance", 10)
    food_effects('cosmopolitan:berry_popsicle_double', "minecraft:fire_resistance", 20)
    food_effects('cosmopolitan:chorus_fruit_popsicle_double', "minecraft:fire_resistance", 20)
    food_effects('cosmopolitan:lime_popsicle_double', "minecraft:fire_resistance", 20)

    // 软糖与鱼籽效果（cosmopolitan 效果 / 未安装模组）
    remove_effects("collectorsreap:apple_gummy", "farmersdelight:comfort")
    food_effects("collectorsreap:apple_gummy", "cosmopolitan:exuberant", 10, 2, 1)
    remove_effects("collectorsreap:glow_berry_gummy", "minecraft:glowing")
    food_effects("collectorsreap:glow_berry_gummy", "cosmopolitan:tracer", 10, 2, 1)
    remove_effects('oceanic_delight:salmon_eggs', "minecraft:conduit_power")
    food_effects('oceanic_delight:salmon_eggs', "minecraft:conduit_power", 10, 0, 0.3)

    // 逆天饱和效果修改（未安装模组）
    remove_effects("cosmopolitan:mashed_potato", "minecraft:saturation")
    food_effects('cosmopolitan:mashed_potato', "farmersdelight:nourishment", 30, 0, 1)
    remove_effects('cosmopolitan:mashed_potato_cone', "minecraft:saturation")
    food_effects('cosmopolitan:mashed_potato_cone', "farmersdelight:nourishment", 30, 0, 1)

    // 咖啡效果（farmersrespite:caffeinated 生效后可切换目标咖啡因效果；此项为未安装物品）
    coffee_effect('farmersrespite:coffee_cake_slice', 150, 0, 150)

    // 红茶效果（未安装模组）
    red_tea_effect("farmersrespite:black_tea", 60, 0, 60, 30)
    red_tea_effect("farmersrespite:long_black_tea", 90, 0, 90, 45)
    red_tea_effect("farmersrespite:strong_black_tea", 30, 1, 30, 30)
    e.modify("farmersrespite:black_cod", item => {
        item.foodProperties = food => {
            food.removeEffect("farmersrespite:caffeinated")
            food.effect("youkaishomecoming:thick", 600, 0, 1)
        }
    })

    // 乌龙茶效果（未安装模组）
    yellow_tea_effect('farmersrespite:yellow_tea', 60, 0, 60, 30)
    yellow_tea_effect('farmersrespite:long_yellow_tea', 90, 0, 90, 45)
    yellow_tea_effect('farmersrespite:strong_yellow_tea', 30, 1, 30, 30)

    // 绿茶效果（未安装模组）
    green_tea_effect('farmersrespite:green_tea', 60, 1, 60, 30)
    green_tea_effect('farmersrespite:long_green_tea', 90, 1, 90, 45)
    green_tea_effect('farmersrespite:strong_green_tea', 30, 2, 30, 30)
    green_tea_effect('cavedelight:fiddlehead_tea', 45, 0, 45, 20)
    green_tea_effect('farmersrespite:green_tea_cookie', 20, 0, 20, 10)

    // 合成后返还酒瓶（未安装模组）
    e.modify([
        'nethervinery:blazewine_pinot',
        'nethervinery:netherite_nectar',
        'nethervinery:ghastly_grenache',
        'nethervinery:lava_fizz',
        'nethervinery:nether_fizz',
        'nethervinery:improved_lava_fizz',
        'nethervinery:improved_nether_fizz'
    ], item => {
        item.setCraftingRemainingItem("vinery:wine_bottle")
    })
})
