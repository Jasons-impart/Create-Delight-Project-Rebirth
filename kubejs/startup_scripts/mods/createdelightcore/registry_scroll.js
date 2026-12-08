/**
 * Tetra 卷轴生成（1.21.1 / Tetra 7.0 适配）
 * 1.20 的写法是 Item.of('tetra:scroll_rolled', { BlockEntityTag: { data: [...] } })，
 * 1.21 里卷轴数据改成了数据组件（ScrollData），旧 NBT 已经读不出来，
 * 会直接抛 "Cannot convert {BlockEntityTag:...}" 并让整段 add 失败，
 * 表现为创造页里 Tetra 卷轴整批消失。这里改成走 ScrollData 构造 + createItemStack()。
 *
 * @param {number[]} glyphs 卷轴放置在世界的纹理（4个数字，随意填）
 * @param {number} intricate 是否为深奥原理图（0为不是，1为是）
 * @param {string} key 卷轴对应的键（用于本地化）
 * @param {number} material 卷轴身的材质
 * @param {string[]} schematics 卷轴可带来的模块改装
 * @param {string} ribbon 缠绕卷轴的丝带颜色（十六进制）
 * @returns {Internal.ItemStack}
 */
function custom_scroll(glyphs, intricate, key, material, schematics, ribbon) {
  try {
    const ScrollData = Java.loadClass('se.mickelus.tetra.blocks.scroll.ScrollData');
    const Optional = Java.loadClass('java.util.Optional');
    const Arrays = Java.loadClass('java.util.Arrays');
    const RL = Java.loadClass('net.minecraft.resources.ResourceLocation');
    const Integer = Java.loadClass('java.lang.Integer');

    const glyphBoxed = (glyphs || []).map((g) => Integer.valueOf(g));
    const schBoxed = (schematics || []).map((s) => RL.parse(String(s)));

    const glyphList = Arrays.asList(Java.to(glyphBoxed, 'java.lang.Object[]'));
    const schList = Arrays.asList(Java.to(schBoxed, 'java.lang.Object[]'));
    const emptyList = Arrays.asList(Java.to([], 'java.lang.Object[]'));

    const data = new ScrollData(
      String(key),
      Optional.empty(),
      intricate === 1,
      material,
      parseInt(ribbon, 16) || 0,
      glyphList,
      schList,
      emptyList
    );
    return data.createItemStack();
  } catch (err) {
    console.warn('[tetra] 卷轴生成失败 ' + key + ': ' + err);
    return Item.of('tetra:scroll_rolled');
  }
}
