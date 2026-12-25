// 锻造相关配方 —— 移植自 CDR 的 Tetra/recipe.js（该文件其余部分已由 recipes.js 覆盖）。
if (
  global.hasAllMods([
    'tetra',
    'create',
    'vintageimprovements',
    'createaddition',
    'createmetallurgy',
  ])
) {
  ServerEvents.recipes((event) => {
    const { create, createaddition, vintageimprovements } = event.recipes;
    const forgedIngot = 'createdelightcore:forged_steel_ingot';
    const forgedSheet = 'createdelightcore:forged_steel_sheet';

    vintageimprovements
      .hammering('tetra:forged_mesh', forgedSheet)
      .id('createdelightcore:tetra/hammering/forged_mesh');

    // 1.21.1 的 createaddition:rolling 只接受 1 个物品输入（"more item inputs (2) than supported (1)"），
    // 原 CDR 的「2 根锻梁滚压成 1 锭」改为一根锻梁压制成锭。
    create
      .pressing(forgedIngot, 'tetra:forged_beam')
      .id('createdelightcore:tetra/pressing/forged_beam');

    cd_deploy('2x tetra:forged_bolt', ['tetra:forged_beam', forgedSheet]).id(
      'createdelightcore:tetra/deploying/forged_bolt'
    );

    create
      .crushing('2x tetra:metal_scrap', forgedIngot)
      .id('createdelightcore:tetra/crushing/metal_scrap_from_forged_steel');

    event
      .shaped('tetra:forged_container', ['AAA', 'A A', 'AAA'], { A: forgedIngot })
      .id('createdelightcore:tetra/crafting/forged_container');

    event
      .shaped('3x tetra:forged_pillar', ['A', 'A', 'A'], { A: forgedIngot })
      .id('createdelightcore:tetra/crafting/forged_pillar');

    event
      .shaped('2x tetra:forged_platform', ['AAA', 'AAA'], { A: forgedIngot })
      .id('createdelightcore:tetra/crafting/forged_platform');

    event
      .shaped('3x tetra:forged_platform_slab', ['AAA'], { A: 'tetra:forged_platform' })
      .id('createdelightcore:tetra/crafting/forged_platform_slab');

    event
      .shaped('4x tetra:forged_wall', ['AA', 'AA'], { A: forgedIngot })
      .id('createdelightcore:tetra/crafting/forged_wall');
  });
}
