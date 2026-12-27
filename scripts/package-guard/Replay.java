import java.nio.file.*;
import java.util.*;
import org.badiff.imp.MemoryDiff;
import org.badiff.io.DefaultSerialization;
import youyihj.hotai.transformers.DiffTransformer;

/** Run Hotai's own transformer, with the same normalized input as ModLauncher. */
public final class Replay {
    public static void main(String[] args) throws Exception {
        byte[] raw = PackageGuard.original(Path.of(args[0]));
        MemoryDiff diff = new MemoryDiff();
        try (var in = Files.newInputStream(PackageGuard.PATCH)) {
            diff.deserialize(DefaultSerialization.newInstance(), in);
        }
        var transformer = new DiffTransformer(Map.of(PackageGuard.TARGET, diff));
        var result = transformer.transform(PackageGuard.parse(raw), null);
        if (!Arrays.equals(PackageGuard.write(result), PackageGuard.replay(raw)))
            throw new AssertionError("Hotai transformer output differs");
        System.out.println("Hotai DiffTransformer OK");
    }
}
