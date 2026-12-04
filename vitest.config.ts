import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const web = fileURLToPath(new URL("./apps/web", import.meta.url));

export default defineConfig({
  test: {
    // Integration tests share one database and one Redis; run test files sequentially.
    fileParallelism: false,
    projects: [
      { resolve: { alias: { "@": web } }, test: { name: "unit", include: ["tests/unit/**/*.test.ts", "packages/**/src/**/*.test.ts", "apps/web/tests/**/*.test.ts"], environment: "node" } },
      {
        test: {
          name: "integration",
          include: ["tests/integration/**/*.test.ts"],
          environment: "node",
          testTimeout: 60_000,
          hookTimeout: 120_000,
        },
      },
    ],
  },
});
