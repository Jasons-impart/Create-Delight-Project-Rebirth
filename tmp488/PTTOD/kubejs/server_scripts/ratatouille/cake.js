ServerEvents.recipes(e => {
    // 仅保留 Farmers Respite / create_central_kitchen 咖啡蛋糕与巧克力蛋糕碎片相关未迁移除项及 coffee_cake 序列组装；
    // 其余蛋糕面糊、模具、巧克力/岩浆/烈焰/肉酱配方已迁入 main (mods/ratatouille/recipes.js)
    remove_recipes_id(e, [
        "create_central_kitchen:crafting/chocolate_cake_from_slices",
        "farmersrespite:coffee_cake",
        "create_central_kitchen:crafting/coffee_cake_from_dough",
        "create_central_kitchen:mixing/coffee_cake",
        "farmersrespite:coffee_cake_from_slices",
        "create_central_kitchen:cutting/chocolate_cake_slice",
    ])
    e.recipes.create.sequenced_assembly("farmersrespite:coffee_cake", "ratatouille:cake_base", [
        e.recipes.create.filling("ratatouille:cake_base", ["ratatouille:cake_base", Fluid.of("createdelight:espresso_fluid", 1000)]),
        e.recipes.create.deploying("ratatouille:cake_base", ["ratatouille:cake_base", "createcafe:roasted_coffee_beans"])
    ])
        .transitionalItem("ratatouille:cake_base")
        .loops(1)
        .id("createdelight:sequenced_assembly/coffee_cake")
})
