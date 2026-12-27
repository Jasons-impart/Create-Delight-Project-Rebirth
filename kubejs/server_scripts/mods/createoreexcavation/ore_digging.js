if (global.hasAllMods(['createoreexcavation', 'createdelightcore'])) {
  (() => {
    const OreDataAttachment = Java.loadClass('com.tom.createores.OreDataAttachment');
    const DrillingRecipe = Java.loadClass('com.tom.createores.recipe.DrillingRecipe');
    const FakePlayer = Java.loadClass('net.neoforged.neoforge.common.util.FakePlayer');
    const Blocks = Java.loadClass('net.minecraft.world.level.block.Blocks');
    const BlockTags = Java.loadClass('net.minecraft.tags.BlockTags');
    const ResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation');
    const clusterMineableTag = BlockTags.create(
      ResourceLocation.parse('createdelightcore:cluster_mineable')
    );

    BlockEvents.broken((event) => {
      const player = event.player;
      const block = event.block;

      if (!block.blockState.is(clusterMineableTag)) {
        return;
      }
      if (player == null || player instanceof FakePlayer) {
        return;
      }

      const y = block.pos.getY();
      const chance = Math.max(0, 1 - (y + 64) / 128) * 0.05;
      if (block.level.random.nextDouble() > chance) {
        return;
      }
      if (!player.hasCorrectToolForDrops(block.blockState)) {
        return;
      }

      const chunk = block.level.getChunkAt(block.pos);
      const oreData = OreDataAttachment.getData(chunk);
      if (oreData == null) {
        return;
      }
      const veinHolder = oreData.getRecipe(block.level.getRecipeManager());
      if (veinHolder == null) {
        return;
      }

      const veinId = veinHolder.id();
      let find = null;
      block.level.getRecipeManager().getRecipes().forEach((holder) => {
        const recipe = holder.value();
        if (recipe instanceof DrillingRecipe && recipe.veinId.equals(veinId)) {
          find = recipe;
        }
      });

      if (find == null) {
        return;
      }
      if (!player.isCreative()) {
        block.popItem(find.getOutput().get(0).getStack());
      }

      block.setBlockState(Blocks.AIR.defaultBlockState(), 2);
      event.cancel();
    });

    ServerEvents.tags('block', (event) => {
      event.add('createdelightcore:cluster_mineable', ['#c:stones', 'minecraft:netherrack']);
    });
  })();
}
