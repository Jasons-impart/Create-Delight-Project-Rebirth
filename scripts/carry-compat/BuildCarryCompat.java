import java.io.*;
import java.nio.file.*;
import java.security.MessageDigest;
import java.util.HexFormat;
import java.util.zip.*;

/** Optional local build for two exact third-party files. Never modify an installed mod. */
public final class BuildCarryCompat {
    private static void verify(Path file, String expected) throws Exception {
        byte[] digest = MessageDigest.getInstance("SHA-256").digest(Files.readAllBytes(file));
        if (!HexFormat.of().formatHex(digest).equals(expected))
            throw new IllegalArgumentException("Unsupported input: " + file.getFileName());
    }

    public static void main(String[] args) throws Exception {
        if (args.length != 3) throw new IllegalArgumentException(
            "Usage: java BuildCarryCompat.java <carry-on.jar> <compat.jar> <new-output.jar>");
        Path carry = Path.of(args[0]), compat = Path.of(args[1]), target = Path.of(args[2]);
        verify(carry, "d4f9576b6593db9486a89d35c1d84c31ee89141d99dbae2aa470350ab53c4e09");
        verify(compat, "7cb883e81261b309815e5256d1548a0fc0ec45df9966c118fb794ddaab7c9df0");
        var bytes = new ByteArrayOutputStream();
        boolean changed = false;
        try (var input = new ZipInputStream(Files.newInputStream(compat));
             var output = new ZipOutputStream(bytes)) {
            for (ZipEntry entry; (entry = input.getNextEntry()) != null;) {
                ZipEntry copy = new ZipEntry(entry.getName());
                copy.setTime(entry.getTime());
                output.putNextEntry(copy);
                if (entry.getName().equals("carryonaerocompat.mixins.json")) {
                    // Carry On now performs distance checks in isInDistance via
                    // ServerPlayer.distanceToSqr. The old Vec3 redirect has no target.
                    String json = new String(input.readAllBytes(), java.nio.charset.StandardCharsets.UTF_8);
                    String updated = json.replace("[ \"PickupHandlerMixin\" ]", "[]");
                    if (updated.equals(json)) throw new IOException("Unexpected mixin config");
                    output.write(updated.getBytes(java.nio.charset.StandardCharsets.UTF_8));
                    changed = true;
                } else {
                    input.transferTo(output);
                }
                output.closeEntry();
            }
        }
        if (!changed) throw new IOException("Missing mixin config");
        Files.write(target, bytes.toByteArray(), StandardOpenOption.CREATE_NEW);
    }
}
