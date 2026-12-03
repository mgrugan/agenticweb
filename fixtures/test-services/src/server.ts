import { buildTestServices } from "./app.js";

const port = Number(process.env.TEST_SERVICES_PORT ?? process.env.PORT ?? 4100);
const host = process.env.TEST_SERVICES_HOST ?? "0.0.0.0";
// On hosted platforms set TEST_SERVICES_PUBLIC_URL to the private address other services use.
const publicUrl = process.env.TEST_SERVICES_PUBLIC_URL ?? (process.env.TEST_SERVICES_HOSTPORT ? `http://${process.env.TEST_SERVICES_HOSTPORT}` : `http://localhost:${port}`);
const { app } = buildTestServices({ baseUrl: publicUrl, sandboxKey: process.env.SANDBOX_API_KEY ?? "sandbox-test-key", logger: true });
app.listen({ port, host }).catch((err) => {
  console.error(err);
  process.exit(1);
});
