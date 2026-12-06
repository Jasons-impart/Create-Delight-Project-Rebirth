ServerEvents.tags('item', (e) => {
  e.add('c:popsicle_mold_filled', ['ratatouille:melon_popsicle_mold_filled']);
  e.add('c:popsicle_mold_solid', ['ratatouille:melon_popsicle_mold_solid']);
});

const solidPopsicleMoldDemolding = {
  'ratatouille:melon_popsicle_mold_solid': 'farmersdelight:melon_popsicle',
  'createdelightcore:empty_popsicle_mold_solid': 'createdelightcore:empty_popsicle',
  'createdelightcore:chorus_fruit_popsicle_mold_solid': 'ends_delight:chorus_fruit_popsicle',
  'createdelightcore:berry_popsicle_mold_solid': 'cosmopolitan:berry_popsicle',
  'createdelightcore:milk_popsicle_mold_solid': 'youkaishomecoming:milk_popsicle',
  'createdelightcore:hamimelon_popsicle_mold_solid': 'fruitsdelight:hamimelon_popsicle',
  'createdelightcore:lime_popsicle_mold_solid': 'collectorsreap:lime_popsicle',
  'createdelightcore:kiwi_popsicle_mold_solid': 'fruitsdelight:kiwi_popsicle',
  'createdelightcore:green_tongue_mold_solid': 'casualnessdelight:green_tongue',
  'createdelightcore:tear_popsicle_mold_solid': 'mynethersdelight:tear_popsicle',
  'createdelightcore:big_popsicle_mold_solid': 'youkaishomecoming:big_popsicle',
  'createdelightcore:corn_popsicle_mold_solid': 'corn_delight:corn_popsicle',
};

function giveOrDropPopsicleDemolding(player, item) {
  if (!player.getInventory().add(item)) {
    player.drop(item, false);
  }
}

Object.entries(solidPopsicleMoldDemolding).forEach(([mold, popsicle]) => {
  ItemEvents.rightClicked(mold, (e) => {
    const { player } = e;
    if (player == null || !player.isPlayer()) return;

    let handStack = player.getItemInHand(e.hand);
    let amount = player.isCrouching() ? handStack.count : 1;
    handStack.shrink(amount);

    giveOrDropPopsicleDemolding(player, Item.of(popsicle, amount));
    giveOrDropPopsicleDemolding(player, Item.of('ratatouille:popsicle_mold', amount));
    player.swing();
    e.cancel();
  });
});

ServerEvents.recipes((e) => {
  remove_recipes_id(e, [
    'ratatouille:freezing/melon_popsicle_mold_solid',
    'create:mixing/melon_juice',
    'create:filling/melon_popsicle_mold_filled',
    'create:filling/melon_juice',
    'ends_delight:food/chorus_fruit_popsicle',
    'mypersonaldelight:crafting/tear_popsicle',
    'create:filling/melon_popsicle_mold_filled_cck',
    'youkaishomecoming:milk_popsicle',
    'fruitsdelight:hamimelon_popsicle',
    'fruitsdelight:kiwi_popsicle',
    'casualnessdelight:crafting_shaped/green_tongue',
    'abnormals_delight:neapolitan/melon_popsicle',
    'youkaishomecoming:big_popsicle',
    'corn_delight:corn_popsicle',
  ]);

  //各种冰棍冰冻制作
  let popsicle_recipe_list = [
    ['createdelightcore:empty_popsicle', Fluid.of('the_bumblezone:sugar_water_still', 100)],
    ['ends_delight:chorus_fruit_popsicle', Fluid.of('createdelightcore:chorusslime', 100)],
    ['cosmopolitan:berry_popsicle', Fluid.of('cosmopolitan:berry_syrup', 100)],
    ['youkaishomecoming:milk_popsicle', FluidIngredients('c:milk', 100)],
    ['fruitsdelight:hamimelon_popsicle', Fluid.of('fruitsdelight:hamimelon_juice', 100)],
    ['fruitsdelight:kiwi_popsicle', Fluid.of('fruitsdelight:kiwi_juice', 100)],
    ['casualnessdelight:green_tongue', Fluid.of('createdelightcore:slime', 100)],
  ];
  popsicle_recipe_list.forEach((popsicle) => {
    let iner = 'ratatouille:popsicle_mold';
    e.recipes.create
      .sequenced_assembly(`createdelightcore:${popsicle[0].split(':')[1]}_mold_filled`, iner, [
        e.recipes.create.filling(iner, [iner, popsicle[1]]),
        cd_step_deploying(iner, iner, 'minecraft:stick'),
      ])
      .loops(1)
      .transitionalItem(iner)
      .id(`createdelightcore:assembly/${popsicle[0].split(':')[1]}_mold_filled`);
    freezing(
      e,
      `createdelightcore:${popsicle[0].split(':')[1]}_mold_filled`,
      `createdelightcore:${popsicle[0].split(':')[1]}_mold_solid`,
      200
    );
    e.recipes.ratatouille
      .demolding(
        [popsicle[0], 'ratatouille:popsicle_mold'],
        `createdelightcore:${popsicle[0].split(':')[1]}_mold_solid`
      )
      .id(`createdelightcore:demolding/${popsicle[0].split(':')[1]}`);
  });
  let popsicle_recipe_list_2 = [
    ['mynethersdelight:tear_popsicle', 'minecraft:ghast_tear'],
    ['youkaishomecoming:big_popsicle', 'youkaishomecoming:ice_cube'],
  ];
  popsicle_recipe_list_2.forEach((popsicle) => {
    let iner = 'ratatouille:popsicle_mold';
    e.recipes.create
      .sequenced_assembly(`createdelightcore:${popsicle[0].split(':')[1]}_mold_filled`, iner, [
        cd_deploy(iner, [iner, popsicle[1]]),
        cd_step_deploying(iner, iner, 'minecraft:stick'),
      ])
      .loops(1)
      .transitionalItem(iner)
      .id(`createdelightcore:assembly/${popsicle[0].split(':')[1]}_mold_filled`);
    freezing(
      e,
      `createdelightcore:${popsicle[0].split(':')[1]}_mold_filled`,
      `createdelightcore:${popsicle[0].split(':')[1]}_mold_solid`,
      200
    );
    e.recipes.ratatouille
      .demolding(
        [popsicle[0], 'ratatouille:popsicle_mold'],
        `createdelightcore:${popsicle[0].split(':')[1]}_mold_solid`
      )
      .id(`createdelightcore:demolding/${popsicle[0].split(':')[1]}`);
  });
  if (cd_fluid_ok('create_central_kitchen:melon_juice')) {
    let iner = 'ratatouille:popsicle_mold';
    e.recipes.create
        .sequenced_assembly('ratatouille:melon_popsicle_mold_filled', iner, [
        e.recipes.create.filling(iner, [iner, Fluid.of('create_central_kitchen:melon_juice', 250)]),
        cd_step_deploying(iner, iner, 'minecraft:stick'),
      ])
      .loops(1)
      .transitionalItem(iner)
      .id('createdelightcore:assembly/melon_popsicle_mold_filled');
    freezing(
      e,
      'ratatouille:melon_popsicle_mold_filled',
      'ratatouille:melon_popsicle_mold_solid',
      200
    );
  }
});

let popsicle_list = [
  'createdelightcore:empty_popsicle',
  'ends_delight:chorus_fruit_popsicle',
  'farmersdelight:melon_popsicle',
  'mynethersdelight:tear_popsicle',
  'youkaishomecoming:milk_popsicle',
  'fruitsdelight:hamimelon_popsicle',
  'collectorsreap:lime_popsicle',
  'fruitsdelight:kiwi_popsicle',
  'casualnessdelight:green_tongue',
  'youkaishomecoming:big_popsicle',
  'corn_delight:corn_popsicle',
];
popsicle_list.forEach((popsicle) => {
  ItemEvents.foodEaten(popsicle, (e) => {
    e.entity.setTicksFrozen(e.entity.getTicksFrozen() + 80);
  });
});
let no_stick_popsicle_list = [
  'createdelightcore:empty_popsicle',
  'ends_delight:chorus_fruit_popsicle',
  'farmersdelight:melon_popsicle',
  'mynethersdelight:tear_popsicle',
  'collectorsreap:lime_popsicle',
  'casualnessdelight:green_tongue',
  'cosmopolitan:berry_popsicle',
];
no_stick_popsicle_list.forEach((popsicle) => {
  ItemEvents.foodEaten(popsicle, (e) => {
    e.server.scheduleInTicks(1, (func) => {
      if (!e.player.isCreative()) {
        if (!e.player.getInventory().add('minecraft:stick')) {
          e.player.drop('minecraft:stick', false);
        }
      }
    });
  });
});
let doublepopsicle_list = [
  'cosmopolitan:berry_popsicle_double',
  'cosmopolitan:chorus_fruit_popsicle_double',
  'cosmopolitan:lime_popsicle_double',
];
doublepopsicle_list.forEach((popsicle) => {
  ItemEvents.foodEaten(popsicle, (e) => {
    e.server.scheduleInTicks(1, (func) => {
      if (!e.player.isCreative()) {
        if (!e.player.getInventory().add('2x minecraft:stick')) {
          e.player.drop('2x minecraft:stick', false);
        }
      }
    });
  });
});

// // 老冰棍

// e.recipes.kubejs.shaped("createdelightcore:empty_popsicle", [
//     " AA",
//     "ABA",
//     "CA "
// ],
//     {
//         A: "#c:ice_cubes",
//         B: "minecraft:sugar",
//         C: "minecraft:stick"
//     })
//     .id("createdelightcore:shaped/empty_popsicle")
// let iner_1 = "minecraft:stick"
// e.recipes.create.sequenced_assembly("createdelightcore:empty_popsicle", iner_1, [
//     cd_step_deploying(iner_1, iner_1, "#c:ice_cubes"),
//     cd_step_deploying(iner_1, iner_1, "minecraft:sugar")
// ])
//     .transitionalItem(iner_1)
//     .loops(1)
//     .id("createdelightcore:sequenced_assembly/empty_popsicle")

// /**
//  *
//  * @param {Internal.ItemStack_} result
//  * @param {Internal.Ingredient_} ingredientItem
//  * @param {Internal.FluidStackJS} ingredientFluid
//  */
// function make_popsicle(result, ingredientItem, ingredientFluid) {
//     if (ingredientItem != null) {
//     e.recipes.kubejs.shaped(result, [
//         "  A",
//         " A ",
//         "B  "
//     ],
//         {
//             A: ingredientItem,
//             B: "createdelightcore:empty_popsicle"
//         })
//         .id(`createdelightcore:shaped/${result.split(":")[1]}`)
//     }
//     if (ingredientFluid != null) {
//         e.recipes.create.filling(result, [
//             "createdelightcore:empty_popsicle",
//             ingredientFluid])
//             .id(`createdelightcore:filling/${result.split(":")[1]}`)
//     }
// }

// make_popsicle("ends_delight:chorus_fruit_popsicle", "ends_delight:chorus_fruit_grain", Fluid.of("create_central_kitchen:chorus_fruit_wine", 250))
// make_popsicle("farmersdelight:melon_popsicle", "minecraft:melon_slice", Fluid.of("create_central_kitchen:melon_juice", 250))
// make_popsicle("fruitsdelight:hamimelon_popsicle", "fruitsdelight:hamimelon_slice", Fluid.of("fruitsdelight:hamimelon_juice", 250))
// make_popsicle("fruitsdelight:kiwi_popsicle", "fruitsdelight:kiwi", Fluid.of("fruitsdelight:kiwi_juice", 250))
// make_popsicle("casualnessdelight:green_tongue", "minecraft:slime_ball", Fluid.of("createdelightcore:slime", 90))
// make_popsicle("collectorsreap:lime_popsicle", "#c:fruits/lime", Fluid.of("createdelightcore:limeade", 250))
// // make_popsicle("youkaishomecoming:milk_popsicle", "#c:milk/milk_bottle", Fluid.of("minecraft:milk", 250))
// cd_deploy("youkaishomecoming:big_popsicle", ["createdelightcore:empty_popsicle", "#c:ice_cubes"])
// cd_deploy('mynethersdelight:tear_popsicle', ['createdelightcore:empty_popsicle', "minecraft:ghast_tear"])
// .id("createdelightcore:deploying/big_popsicle")
// //西瓜冰棍配方替换
// e.recipes.kubejs.shaped(
//     'farmersdelight:melon_popsicle',
//     [
//         " AA",
//         "BAA",
//         "CB "
//     ], {
//         A: "minecraft:melon_slice",
//         B: "#c:ice_cubes",
//         C: "minecraft:stick"
//     }
// ).id("abnormals_delight:neapolitan/melon_popsicle")
// // 牛奶冰棍特殊处理
// e.recipes.kubejs.shaped(
//     "youkaishomecoming:milk_popsicle",
//     [
//         "  A",
//         " A ",
//         "B  "
//     ], {
//         A: "#c:milk/milk_bottle",
//         B: "createdelightcore:empty_popsicle"
//     }
// ).id("createdelightcore:shaped/milk_popsicle")
// e.recipes.create.filling(
//     "youkaishomecoming:milk_popsicle",
//     [
//         "createdelightcore:empty_popsicle",
//         FluidIngredients("c:milk", 250)
//     ]
// ).id("createdelightcore:filling/milk_popsicle")
