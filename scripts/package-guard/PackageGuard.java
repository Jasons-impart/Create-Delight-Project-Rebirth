import java.io.*;
import java.nio.file.*;
import java.security.MessageDigest;
import java.util.*;
import java.util.jar.JarFile;
import org.badiff.MemoryDiffs;
import org.badiff.imp.MemoryDiff;
import org.badiff.io.DefaultSerialization;
import org.objectweb.asm.*;
import org.objectweb.asm.tree.*;
import static org.objectweb.asm.Opcodes.*;

/** Generate or verify a Hotai 2.0 delta against the pinned, ASM-normalized Create class. */
public final class PackageGuard {
    static final String CREATE = "com/simibubi/create/";
    static final String TARGET = CREATE + "content/logistics/packager/PackagerItemHandler";
    static final String STACK = "net/minecraft/world/item/ItemStack";
    static final String TYPE = "net/minecraft/core/component/DataComponentType";
    static final String CONTENTS = "net/minecraft/world/item/component/ItemContainerContents";
    static final Path PATCH = Path.of("hotai", TARGET + ".badiff");

    static ClassNode parse(byte[] bytes) {
        ClassNode node = new ClassNode();
        new ClassReader(bytes).accept(node, 0);
        return node;
    }

    static byte[] write(ClassNode node) {
        ClassWriter writer = new ClassWriter(0);
        node.accept(writer);
        return writer.toByteArray();
    }

    static void guard(ClassNode node) {
        MethodNode insert = node.methods.stream().filter(m -> m.name.equals("insertItem")
            && m.desc.equals("(IL" + STACK + ";Z)L" + STACK + ";")).findFirst().orElseThrow();
        // Both simulation and actual insertion must return the complete input before
        // unwrapBox is called. Never truncate the component or mutate the source stack.
        InsnList code = new InsnList();
        LabelNode normal = new LabelNode();
        code.add(new VarInsnNode(ALOAD, 2));
        code.add(new FieldInsnNode(GETSTATIC, CREATE + "AllDataComponents", "PACKAGE_CONTENTS", "L" + TYPE + ";"));
        code.add(new FieldInsnNode(GETSTATIC, CONTENTS, "EMPTY", "L" + CONTENTS + ";"));
        code.add(new MethodInsnNode(INVOKEVIRTUAL, STACK, "getOrDefault",
            "(L" + TYPE + ";Ljava/lang/Object;)Ljava/lang/Object;", false));
        code.add(new TypeInsnNode(CHECKCAST, CONTENTS));
        code.add(new MethodInsnNode(INVOKEVIRTUAL, CONTENTS, "getSlots", "()I", false));
        code.add(new IntInsnNode(BIPUSH, 9)); // PackageItem.getContents in Create 6.0.10
        code.add(new JumpInsnNode(IF_ICMPLE, normal));
        code.add(new VarInsnNode(ALOAD, 2));
        code.add(new InsnNode(ARETURN));
        code.add(normal);
        code.add(new FrameNode(F_SAME, 0, null, 0, null));
        insert.instructions.insert(code);
        insert.maxStack = Math.max(insert.maxStack, 3);
    }

    static byte[] original(Path jar) throws Exception {
        String hash = HexFormat.of().formatHex(MessageDigest.getInstance("SHA-1").digest(Files.readAllBytes(jar)));
        if (!hash.equals("0e97e49837bed766e6f28a4c95b04885d6acc353"))
            throw new IllegalArgumentException("Expected Create 1.21.1-6.0.10");
        try (JarFile file = new JarFile(jar.toFile())) {
            return file.getInputStream(file.getJarEntry(TARGET + ".class")).readAllBytes();
        }
    }

    static byte[] replay(byte[] raw) throws Exception {
        MemoryDiff diff = new MemoryDiff();
        try (InputStream in = Files.newInputStream(PATCH)) {
            diff.deserialize(DefaultSerialization.newInstance(), in);
            if (in.read() != -1) throw new IOException("Trailing data");
        }
        byte[] baseline = write(parse(raw));
        byte[] patched = MemoryDiffs.apply(baseline, diff);
        ClassNode expected = parse(raw);
        guard(expected);
        if (!Arrays.equals(patched, write(expected)) || !Arrays.equals(baseline, MemoryDiffs.undo(patched, diff)))
            throw new AssertionError("Hotai round trip failed");
        return patched;
    }

    public static void main(String[] args) throws Exception {
        byte[] raw = original(Path.of(args[0]));
        if (args.length == 2 && args[1].equals("--generate")) {
            ClassNode node = parse(raw);
            byte[] baseline = write(node);
            guard(node);
            var diff = MemoryDiffs.diff(baseline, write(node));
            Files.createDirectories(PATCH.getParent());
            try (OutputStream out = Files.newOutputStream(PATCH)) {
                diff.serialize(DefaultSerialization.newInstance(), out);
            }
        }
        replay(raw);
        System.out.println("Hotai apply/undo OK");
    }
}
