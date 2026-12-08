// priority: 1200
// 移植自 CDR；类名按 NeoForge 1.21 / 各 mod 1.21 实际包名校正，并对缺失类容错。

global.CDPortTryLoad =
  global.CDPortTryLoad ||
  function (name) {
    try {
      return Java.loadClass(name);
    } catch (err) {
      console.warn('[CDPort] server class missing: ' + name);
      return null;
    }
  };

global.CDServerJavaClasses = {
  $ACEntityRegistry: global.CDPortTryLoad(
    'com.github.alexmodguy.alexscaves.server.entity.ACEntityRegistry'
  ),
  $AABB: global.CDPortTryLoad('net.minecraft.world.phys.AABB'),
  $AdventureConfig: global.CDPortTryLoad('dev.shadowsoffire.apotheosis.AdventureConfig'),
  $ArrayList: global.CDPortTryLoad('java.util.ArrayList'),
  $AtlasPlanet: global.CDPortTryLoad('com.lightning.northstar.item.atlas.SpaceAtlasContent$Planet'),
  $AtlasReading: global.CDPortTryLoad(
    'com.lightning.northstar.item.atlas.SpaceAtlasContent$AtlasReading'
  ),
  $AttachmentDataUtils: global.CDPortTryLoad('com.tacz.guns.util.AttachmentDataUtils'),
  $BeltBlock: global.CDPortTryLoad('com.simibubi.create.content.kinetics.belt.BeltBlock'),
  $BeltBlockEntity: global.CDPortTryLoad(
    'com.simibubi.create.content.kinetics.belt.BeltBlockEntity'
  ),
  $BigItemStack: global.CDPortTryLoad('com.simibubi.create.content.logistics.BigItemStack'),
  $BlockItem: global.CDPortTryLoad('net.minecraft.world.item.BlockItem'),
  $BlockPos: global.CDPortTryLoad('net.minecraft.core.BlockPos'),
  $BlockStateProperties: global.CDPortTryLoad(
    'net.minecraft.world.level.block.state.properties.BlockStateProperties'
  ),
  $Boolean: global.CDPortTryLoad('java.lang.Boolean'),
  $ButcherBlockBlockEntity: global.CDPortTryLoad(
    'com.lance5057.butchercraft.workstations.butcherblock.ButcherBlockBlockEntity'
  ),
  $CheeseWheelBlock: global.CDPortTryLoad('umpaz.brewinandchewin.common.block.CheeseWheelBlock'),
  $ClientboundSetSubtitleTextPacket: global.CDPortTryLoad(
    'net.minecraft.network.protocol.game.ClientboundSetSubtitleTextPacket'
  ),
  $ClientboundSetTitleTextPacket: global.CDPortTryLoad(
    'net.minecraft.network.protocol.game.ClientboundSetTitleTextPacket'
  ),
  $CrossPlatformStuff: global.CDPortTryLoad(
    'io.github.flemmli97.improvedmobs.platform.CrossPlatformStuff'
  ),
  $CompoundTag: global.CDPortTryLoad('net.minecraft.nbt.CompoundTag'),
  $CuriosApi: global.CDPortTryLoad('top.theillusivec4.curios.api.CuriosApi'),
  $Direction: global.CDPortTryLoad('net.minecraft.core.Direction'),
  $DoubleBlockHalf: global.CDPortTryLoad(
    'net.minecraft.world.level.block.state.properties.DoubleBlockHalf'
  ),
  $EnergyCellBlockItem: global.CDPortTryLoad('appeng.block.networking.EnergyCellBlockItem'),
  $EntityDataProvider: global.CDPortTryLoad(
    'com.github.alexthe666.iceandfire.entity.props.EntityDataProvider'
  ),
  $EntityDragonBase: global.CDPortTryLoad(
    'com.github.alexthe666.iceandfire.entity.EntityDragonBase'
  ),
  $FluidIngredient: global.CDPortTryLoad(
    'com.lowdragmc.mbd2.api.recipe.ingredient.FluidIngredient'
  ),
  $FluidRecipeCapability: global.CDPortTryLoad(
    'com.lowdragmc.mbd2.common.capability.recipe.FluidRecipeCapability'
  ),
  $FTBTeamsAPI: global.CDPortTryLoad('dev.ftb.mods.ftbteams.api.FTBTeamsAPI'),
  $FluidStackJS: global.CDPortTryLoad('dev.latvian.mods.kubejs.core.FluidStackKJS'),
  $FoodList: global.CDPortTryLoad('com.tarinoita.solsweetpotato.tracking.FoodList'),
  $FoodModelHelper: global.CDPortTryLoad(
    'dev.xkmc.youkaishomecoming.content.pot.table.food.FoodModelHelper'
  ),
  $ForgeEnergyRecipeCapability: global.CDPortTryLoad(
    'com.lowdragmc.mbd2.common.capability.recipe.ForgeEnergyRecipeCapability'
  ),
  $ForgeRegistries: global.CDPortTryLoad('net.minecraft.core.registries.BuiltInRegistries'),
  $GrowthDetectorItem: global.CDPortTryLoad(
    'com.teamtea.eclipticseasons.common.item.GrowthDetectorItem'
  ),
  $TetrawearArmorHelper: global.CDPortTryLoad('se.mickelus.tetrawear.util.ArmorHelper'),
  $HeightmapTypes: global.CDPortTryLoad('net.minecraft.world.level.levelgen.Heightmap$Types'),
  $HumidityControlProvider: global.CDPortTryLoad(
    'com.teamtea.eclipticseasons.common.core.crop.HumidityControlProvider'
  ),
  $ICurioItem: global.CDPortTryLoad('top.theillusivec4.curios.api.type.capability.ICurioItem'),
  $IGun: global.CDPortTryLoad('com.tacz.guns.api.item.IGun'),
  $IMultiPart: global.CDPortTryLoad('com.lowdragmc.mbd2.api.machine.IMultiPart'),
  $Ingredients: global.CDPortTryLoad('net.minecraft.world.item.crafting.Ingredient'),
  $Integer: global.CDPortTryLoad('java.lang.Integer'),
  $ItemApplicationRecipe: global.CDPortTryLoad(
    'com.simibubi.create.content.kinetics.deployer.ItemApplicationRecipe'
  ),
  $ItemEntity: global.CDPortTryLoad('net.minecraft.world.entity.item.ItemEntity'),
  $ItemEffect: global.CDPortTryLoad('se.mickelus.tetra.effect.ItemEffect'),
  $IModularItem: global.CDPortTryLoad('se.mickelus.tetra.items.modular.IModularItem'),
  $ItemRecipeCapability: global.CDPortTryLoad(
    'com.lowdragmc.mbd2.common.capability.recipe.ItemRecipeCapability'
  ),
  $ItemStack: global.CDPortTryLoad('net.minecraft.world.item.ItemStack'),
  $ItemStackHandler: global.CDPortTryLoad('net.neoforged.neoforge.items.ItemStackHandler'),
  $ItemTradeData: global.CDPortTryLoad(
    'io.github.lightman314.lightmanscurrency.common.traders.item.tradedata.ItemTradeData'
  ),
  $KineticBlockEntity: global.CDPortTryLoad(
    'com.simibubi.create.content.kinetics.base.KineticBlockEntity'
  ),
  $LootContextParamSets: global.CDPortTryLoad(
    'net.minecraft.world.level.storage.loot.parameters.LootContextParamSets'
  ),
  $LootParams$Builder: global.CDPortTryLoad(
    'net.minecraft.world.level.storage.loot.LootParams$Builder'
  ),
  $mbdFluidStack: global.CDPortTryLoad('com.lowdragmc.lowdraglib.side.fluid.FluidStack'),
  $MBDKineticMachineBlockEntity: global.CDPortTryLoad(
    'com.lowdragmc.mbd2.integration.create.machine.MBDKineticMachineBlockEntity'
  ),
  $MBDMultiblockMachine: global.CDPortTryLoad(
    'com.lowdragmc.mbd2.common.machine.MBDMultiblockMachine'
  ),
  $MBDPartMachine: global.CDPortTryLoad('com.lowdragmc.mbd2.common.machine.MBDPartMachine'),
  $MeatHookBlockEntity: global.CDPortTryLoad(
    'com.lance5057.butchercraft.workstations.hook.MeatHookBlockEntity'
  ),
  $MechanicalCraftingRecipe: global.CDPortTryLoad(
    'com.simibubi.create.content.kinetics.crafter.MechanicalCraftingRecipe'
  ),
  $MillingRecipe: global.CDPortTryLoad(
    'com.simibubi.create.content.kinetics.millstone.MillingRecipe'
  ),
  $LivingEntity: global.CDPortTryLoad('net.minecraft.world.entity.LivingEntity'),
  $Mob: global.CDPortTryLoad('net.minecraft.world.entity.Mob'),
  $MobEffect: global.CDPortTryLoad('net.minecraft.world.effect.MobEffect'),
  $MobEffects: global.CDPortTryLoad('net.minecraft.world.effect.MobEffects'),
  $MobSpawnType: global.CDPortTryLoad('net.minecraft.world.entity.MobSpawnType'),
  $ModularItem: global.CDPortTryLoad('se.mickelus.tetra.items.modular.ModularItem'),
  $Mth: global.CDPortTryLoad('net.minecraft.util.Mth'),
  $NorthstarConfigs: global.CDPortTryLoad('com.lightning.northstar.config.NorthstarConfigs'),
  $NorthstarRegistries: global.CDPortTryLoad('com.lightning.northstar.content.NorthstarRegistries'),
  $OreDataCapability: global.CDPortTryLoad('com.tom.createores.OreDataAttachment'),
  $OreVeinAtlasItem: global.CDPortTryLoad('com.tom.createores.item.OreVeinAtlasItem'),
  $OreVeinGenerator: global.CDPortTryLoad('com.tom.createores.OreVeinGenerator'),
  $PackageEntity: global.CDPortTryLoad('com.simibubi.create.content.logistics.box.PackageEntity'),
  $PackageItem: global.CDPortTryLoad('com.simibubi.create.content.logistics.box.PackageItem'),
  $PackageOrderWithCrafts: global.CDPortTryLoad(
    'com.simibubi.create.content.logistics.stockTicker.PackageOrderWithCrafts'
  ),
  $PieBlock: global.CDPortTryLoad('vectorwing.farmersdelight.common.block.PieBlock'),
  $PlatformImpl: global.CDPortTryLoad('dev.architectury.platform.forge.PlatformImpl'),
  $PlayerListing: global.CDPortTryLoad(
    'io.github.lightman314.lightmanscurrency.common.traders.rules.types.PlayerListing'
  ),
  $ProgressChange: global.CDPortTryLoad('dev.ftb.mods.ftbquests.util.ProgressChange'),
  $QualityConfig: global.CDPortTryLoad('de.cadentem.quality_food.config.QualityConfig'),
  $QualityUtils: global.CDPortTryLoad('de.cadentem.quality_food.util.QualityUtils'),
  $Quest: global.CDPortTryLoad('dev.ftb.mods.ftbquests.quest.Quest'),
  $RecipeType: global.CDPortTryLoad('net.minecraft.world.item.crafting.RecipeType'),
  $Registries: global.CDPortTryLoad('net.minecraft.core.registries.Registries'),
  $ResourceLocation: global.CDPortTryLoad('net.minecraft.resources.ResourceLocation'),
  $SelectorWidget: global.CDPortTryLoad('com.lowdragmc.lowdraglib.gui.widget.SelectorWidget'),
  $ServerQuestFile: global.CDPortTryLoad('dev.ftb.mods.ftbquests.quest.ServerQuestFile'),
  $RocketDestination: global.CDPortTryLoad(
    'com.lightning.northstar.contraption.rocket.RocketDestination'
  ),
  $ServerPlayer: global.CDPortTryLoad('net.minecraft.server.level.ServerPlayer'),
  $ShaftBlock: global.CDPortTryLoad('com.simibubi.create.content.kinetics.simpleRelays.ShaftBlock'),
  $SizedIngredient: global.CDPortTryLoad(
    'com.lowdragmc.mbd2.api.recipe.ingredient.SizedIngredient'
  ),
  $SolarHolder: global.CDPortTryLoad('com.teamtea.eclipticseasons.common.core.SolarHolders'),
  $SpaceAtlasContent: global.CDPortTryLoad('com.lightning.northstar.item.atlas.SpaceAtlasContent'),
  $StaffLootCategory: global.CDPortTryLoad('net.kayn.fallen_gems_affixes.util.LootCategoryUtil'),
  $SuperGlueEntity: global.CDPortTryLoad(
    'com.simibubi.create.content.contraptions.glue.SuperGlueEntity'
  ),
  $SuspiciousEffectHolder: global.CDPortTryLoad(
    'net.minecraft.world.level.block.SuspiciousEffectHolder'
  ),
  $SwitchWidget: global.CDPortTryLoad('com.lowdragmc.lowdraglib.gui.widget.SwitchWidget'),
  $TableClothBlockEntity: global.CDPortTryLoad(
    'com.simibubi.create.content.logistics.tableCloth.TableClothBlockEntity'
  ),
  $TableItemManager: global.CDPortTryLoad(
    'dev.xkmc.youkaishomecoming.content.pot.table.item.TableItemManager'
  ),
  $TextTexture: global.CDPortTryLoad('com.lowdragmc.lowdraglib2.gui.texture.TextTexture'),
  $TimelessAPI: global.CDPortTryLoad('com.tacz.guns.api.TimelessAPI'),
  $TraderAPI: global.CDPortTryLoad('io.github.lightman314.lightmanscurrency.api.traders.TraderAPI'),
  $TraderData: global.CDPortTryLoad(
    'io.github.lightman314.lightmanscurrency.api.traders.TraderData'
  ),
  $ResourceBorderTexture: global.CDPortTryLoad(
    'com.lowdragmc.lowdraglib.gui.texture.ResourceBorderTexture'
  ),
  $TraderDataCache: global.CDPortTryLoad(
    'io.github.lightman314.lightmanscurrency.common.data.types.TraderDataCache'
  ),
  $UUID: global.CDPortTryLoad('java.util.UUID'),
};
