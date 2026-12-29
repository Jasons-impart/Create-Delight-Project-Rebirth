if (global.hasAllMods(['createdelightcore', 'create', 'bakeries'])) {
  ServerEvents.recipes((event) => {
    const { create, kubejs } = event.recipes;
    const id = (path) => `createdelightcore:ice_cream/${path}`;
    const hasCosmopolitanCream = global.hasMod('cosmopolitan');
    const creamInputs = hasCosmopolitanCream
      ? [Fluid.of('cosmopolitan:cream', 500)]
      : [Ingredient.of('#c:creams'), Ingredient.of('#c:creams')];

    /**
     * Ported from 1.20.1 Custom/food/icecream.js; milkshake big_centrifugation separation
     * is already defined in kubejs/server_scripts/mods/mbd2/big_centrifugation.js.
     */
    const makeIceCream = ({ flavor, ingredient, scoop, iceCream, milkshake }) => {
      if (!global.itemExists(scoop)) {
        return;
      }

      const iceCreamFluid = `createdelightcore:${flavor}_ice_cream`;
      const milkshakeFluid = `createdelightcore:${flavor}_milkshake`;

      event.remove({ output: Fluid.of(iceCreamFluid), type: 'create:mixing' });

      create
        .mixing(
          Fluid.of(iceCreamFluid, 750),
          [ingredient].concat(creamInputs, [Fluid.of('createdelightcore:base_syrup', 250)])
        )
        .heatRequirement('cooled')
        .id(id(`mixing/${flavor}_ice_cream`));

      create
        .mixing(scoop, Fluid.of(iceCreamFluid, 750))
        .heatRequirement('frozen')
        .id(id(`mixing/${scoop.split(':')[1]}`));

      create
        .mixing(Fluid.of(milkshakeFluid, 500), [
          Fluid.of(iceCreamFluid, 250),
          fluid_tag_ingredient('c:milk', 250),
        ])
        .id(id(`mixing/${flavor}_milkshake`));

      if (iceCream && global.itemExists(iceCream)) {
        event.remove({ output: iceCream, type: 'minecraft:crafting_shapeless' });

        create
          .deploying(Item.of(iceCream), ['minecraft:bowl', scoop])
          .id(id(`deploying/${iceCream.split(':')[1]}`));

        kubejs
          .shapeless(iceCream, ['minecraft:bowl', scoop])
          .id(id(`shapeless/${iceCream.split(':')[1]}`));

        kubejs
          .shapeless(scoop, [iceCream])
          .replaceIngredient(iceCream, 'minecraft:bowl')
          .id(id(`shapeless/${scoop.split(':')[1]}`));
      }

      if (milkshake && global.itemExists(milkshake)) {
        create
          .filling(milkshake, ['minecraft:glass_bottle', Fluid.of(milkshakeFluid, 250)])
          .id(id(`filling/${milkshake.split(':')[1]}`));

        create
          .emptying([Fluid.of(milkshakeFluid, 250), 'minecraft:glass_bottle'], milkshake)
          .id(id(`emptying/${milkshake.split(':')[1]}`));
      }
    };

    // Seasonals flavors (pumpkin, beetroot) remain excluded until seasonals is installed
    // because their flavor ingredients (#seasonals:pumpkin_puree, seasonals:roasted_beetroot) are absent.
    [
      {
        flavor: 'chocolate',
        ingredient: Ingredient.of('#c:bars/chocolate'),
        scoop: 'alexscavesup:chocolate_ice_cream_scoop',
        iceCream: 'neapolitan:chocolate_ice_cream',
        milkshake: 'neapolitan:chocolate_milkshake',
      },
      {
        flavor: 'adzuki',
        ingredient: 'neapolitan:roasted_adzuki_beans',
        scoop: 'createdelightcore:adzuki_ice_cream_scoop',
        iceCream: 'neapolitan:adzuki_ice_cream',
        milkshake: 'neapolitan:adzuki_milkshake',
      },
      {
        flavor: 'vanilla',
        ingredient: 'neapolitan:dried_vanilla_pods',
        scoop: 'alexscavesup:vanilla_ice_cream_scoop',
        iceCream: 'neapolitan:vanilla_ice_cream',
        milkshake: 'neapolitan:vanilla_milkshake',
      },
      {
        flavor: 'banana',
        ingredient: Ingredient.of('#c:foods/banana'),
        scoop: 'createdelightcore:banana_ice_cream_scoop',
        iceCream: 'neapolitan:banana_ice_cream',
        milkshake: 'neapolitan:banana_milkshake',
      },
      {
        flavor: 'strawberry',
        ingredient: 'neapolitan:strawberries',
        scoop: 'createdelightcore:strawberry_ice_cream_scoop',
        iceCream: 'neapolitan:strawberry_ice_cream',
        milkshake: 'neapolitan:strawberry_milkshake',
      },
      {
        flavor: 'mint',
        ingredient: 'neapolitan:mint_leaves',
        scoop: 'createdelightcore:mint_ice_cream_scoop',
        iceCream: 'neapolitan:mint_ice_cream',
        milkshake: 'neapolitan:mint_milkshake',
      },
      {
        flavor: 'lime',
        ingredient: Ingredient.of('#c:fruits/lime'),
        scoop: 'createdelightcore:lime_ice_cream_scoop',
        iceCream: 'collectorsreap:lime_ice_cream',
        milkshake: 'collectorsreap:lime_milkshake',
      },
      {
        flavor: 'pomegranate',
        ingredient: Ingredient.of('#c:fruits/pomegranate'),
        scoop: 'createdelightcore:pomegranate_ice_cream_scoop',
        iceCream: 'collectorsreap:pomegranate_ice_cream',
        milkshake: 'collectorsreap:pomegranate_milkshake',
      },
      {
        flavor: 'sweet_berry',
        ingredient: Ingredient.of('#alexscavesup:sweet_berries'),
        scoop: 'alexscavesup:sweetberry_ice_cream_scoop',
        iceCream: 'seasonals:sweet_berry_ice_cream',
        milkshake: 'seasonals:sweet_berry_milkshake',
      },
      {
        flavor: 'apple',
        ingredient: 'minecraft:apple',
        scoop: 'createdelightcore:apple_ice_cream_scoop',
        iceCream: 'cosmopolitan:apple_ice_cream',
        milkshake: 'cosmopolitan:apple_milkshake',
      },
      {
        flavor: 'carrot',
        ingredient: Ingredient.of('#c:crops/carrot'),
        scoop: 'createdelightcore:carrot_ice_cream_scoop',
        iceCream: 'cosmopolitan:carrot_ice_cream',
        milkshake: 'cosmopolitan:carrot_milkshake',
      },
      {
        flavor: 'enchanted_fruit',
        ingredient: 'quark:ancient_fruit',
        scoop: 'createdelightcore:enchanted_fruit_ice_cream_scoop',
        iceCream: 'cosmopolitan:enchanted_fruit_ice_cream',
        milkshake: 'cosmopolitan:enchanted_fruit_milkshake',
      },
      {
        flavor: 'glow_berry',
        ingredient: 'minecraft:glow_berries',
        scoop: 'createdelightcore:glow_berry_ice_cream_scoop',
        iceCream: 'cosmopolitan:glow_berry_ice_cream',
        milkshake: 'cosmopolitan:glow_berry_milkshake',
      },
    ].forEach(makeIceCream);
  });
}

/**
 * Ported from 1.20.1 Custom/food/icecream.js. Play Neapolitan eat SFX on the
 * server when right-clicking the incomplete ice cream; skip if the sound is absent.
 */
(() => {
  if (!global.hasAllMods(['createdelightcore', 'neapolitan'])) {
    return;
  }

  const SoundRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries');
  const SoundResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');
  const PlayersSoundSource = Java.loadClass('net.minecraft.sounds.SoundSource');
  const eatSoundId = SoundResourceLocation.parse('neapolitan:item.ice_cream.eat');

  ItemEvents.rightClicked('createdelightcore:incomplete_neapolitan_ice_cream', (event) => {
    if (!SoundRegistries.SOUND_EVENT.containsKey(eatSoundId)) {
      return;
    }

    const soundEvent = SoundRegistries.SOUND_EVENT.getOptional(eatSoundId);
    if (!soundEvent.isPresent()) {
      return;
    }

    event.level.playSound(
      null,
      event.player.blockPosition(),
      soundEvent.get(),
      PlayersSoundSource.PLAYERS,
      1.0,
      1.0
    );
  });
})();
