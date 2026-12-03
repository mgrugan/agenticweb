import { createDb, runMigrations } from "@iae/database";
import { buildApp } from "./app.js";
import { loadConfig } from "./config.js";

const config = loadConfig();
if (config.RUN_MIGRATIONS_ON_START) await runMigrations(config.DATABASE_URL);
const { db, close } = createDb(config.DATABASE_URL);
const { app } = await buildApp({ db, config });

const shutdown = async (signal: string) => {
  app.log.info({ signal }, "shutting down");
  await app.close();
  await close();
  process.exit(0);
};
process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));

await app.listen({ host: config.API_HOST, port: config.API_PORT });
