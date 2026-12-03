import { defineConfig } from "tsup";

// Bundle workspace packages (they export TS source); keep third-party deps external.
export default defineConfig({
  entry: ["src/main.ts", "src/benchmark/cli.ts"],
  format: ["esm"],
  platform: "node",
  target: "node20",
  outDir: "dist",
  sourcemap: true,
  clean: true,
  noExternal: [/^@iae\//],
  // Third-party packages stay external and are resolved from node_modules at runtime.
  external: [/^(?!@iae\/)[^./]/],
  banner: { js: "import { createRequire as __cr } from 'module'; const require = __cr(import.meta.url);" },
});
