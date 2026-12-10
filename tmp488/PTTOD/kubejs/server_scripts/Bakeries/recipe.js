ServerEvents.recipes(e => {
    const { create, kubejs } = e.recipes
    // 仅保留因 Bakeries 1.0.4 缺少对应物品或 frycooks_delight 未接入而暂挂的 5 个分支与胡萝卜蛋糕参考块；
    // 其余在包配方与标签清理已迁入 main (#177, mods/bakeries/{recipes,tags}.js)

    e.replaceInput({id: "bakeries:compat/raw_yuntui_mooncake"}, "bakeries:crispy_dough", "createdelight:oil_dough")

    // 浆果面包面胚与烘焙
    kubejs.shapeless(
        "bakeries:berry_bread_dough",
        [
            "bakeries:round_bread_dough",
            "minecraft:sweet_berries"
        ]
    ).id("createdelight:berry_bread_dough_manual_only")
    create.deploying(
        "bakeries:berry_bread_dough",
        [
            "bakeries:round_bread_dough",
            "minecraft:sweet_berries"
        ]
    ).id("createdelight:deploying/berry_bread_dough")
    baking(e, 'bakeries:berry_bread_dough', 'bakeries:berry_bread', 1, "food", 100)

    // 佛卡夏面胚（依赖 frycooks_delight:canola_oil）
    kubejs.shaped("bakeries:focaccia_dough", [
        "ABC",
        " D "
    ], {
        A: "#forge:vegetables/onion",
        B: "#forge:vegetables/tomato",
        C: "frycooks_delight:canola_oil",
        D: "ratatouille:salty_dough"
    })
        .id("createdelight:focaccia")

    // 司康面胚与奶油南瓜派面胚
    create.cutting("8x bakeries:scone_dough", 'createdelight:puff_pastry')
        .id("createdelight:cutting/scone_dough")
    kubejs.shapeless(
        "bakeries:cream_pumpkin_pie_dough",
        [
            "createdelight:puff_pastry",
            "farmersdelight:pumpkin_slice",
            "bakeries:foamed_cream"
        ]
    ).id("createdelight:cream_pumpkin_pie_dough")
    baking(e, 'bakeries:cream_pumpkin_pie_dough', 'bakeries:cream_pumpkin_pie', 1, "food", 100)
    e.custom({
        "type": "bakeries:dough_crafting_table",
        "count": 8,
        "ingredient":
        {
            "item": "createdelight:puff_pastry"
        },
        "result": "bakeries:scone_dough"
    }).id("createdelight:dough_crafting_table/scone_dough")

    // {
    //     let iner = "bakeries:mould_two"
    //     create.sequenced_assembly("bakeries:mould_carrot_cake_paste", "bakeries:mould_two", [
    //         create.filling(iner, [iner, Fluid.of("createdelight:cake_batter", 500)]),
    //         create.deploying(iner, [iner, "bakeries:brown_sugar_cube"]),
    //         create.deploying(iner, [iner, "minecraft:carrots"])
    //     ])
    //     .loops(1)
    //     .transitionalItem(iner)
    //     .id("createdelight:sequence_assembly/mould_carrot_cake_paste")
    // }

    // baking(e, "bakeries:mould_carrot_cake_paste", "bakeries:mould_carrot_cake", 1, "food", 100)

    // 云腿月饼烘焙
    baking(e, "bakeries:raw_yuntui_mooncake", "bakeries:yuntui_mooncake", 1, "food", 100)
})
