/** Write the OpenAPI document to openapi.json without a live database (routes are registered, not executed). */
import { writeFileSync } from "node:fs";
import { createDb } from "@iae/database";
import { Redis } from "ioredis";
import { buildApp } from "../app.js";
import { loadConfig } from "../config.js";

const config = loadConfig();
const { db, close } = createDb(config.DATABASE_URL);
const redis = new Redis(config.REDIS_URL, { lazyConnect: true, maxRetriesPerRequest: null });
const { app } = await buildApp({ db, config, logger: false, redis });
await app.ready();
const out = process.argv[2] ?? "openapi.json";
writeFileSync(out, JSON.stringify(app.swagger(), null, 2));
console.log(`wrote ${out}`);
await app.close();
redis.disconnect();
await close();
