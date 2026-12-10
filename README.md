# Internet Action Engine

Infrastructure that **discovers, verifies, compiles, stores and reuses executable workflows** for AI agents. An agent asks for an action (`commerce.orders.track`) instead of re-exploring a website or API every time. The engine resolves the action, checks permissions, estimates cost, picks a route, runs a verified deterministic workflow, and returns structured evidence and a tamper-evident receipt.

It is not a chatbot. Models are used only to *find and compile* workflows (and, optionally, as a costed fallback strategy). Execution is deterministic.

```
            ┌────────────── apps/web (Next.js dashboard) ──────────────┐
            │  server-side proxy holds the API key; browser never does │
            └───────────────────────────┬──────────────────────────────┘
                                        │ REST /v1 (OpenAPI at /openapi.json, /docs)
┌───────────────────────────────────────▼───────────────────────────────────────┐
│ apps/api (Fastify)   auth · scopes · rate limits · execution API · registry    │
│   ExecutionService: resolve → validate → authorise → estimate → route →        │
│                     execute → verify → receipt → reliability / self-repair     │
└───────┬──────────────────────────┬───────────────────────────┬─────────────────┘
        │ Postgres (Drizzle)       │ Redis (BullMQ)             │ connectors (SSRF-guarded)
        │ registry, executions,    │ discovery + benchmark      │ REST/OpenAPI · sandboxed
        │ receipts, leases, costs  │ queues                     │ Playwright · MCP server
┌───────▼──────────────────────────▼──────────┐                 │
│ apps/worker ×N (stateless)                  │─────────────────┘
│  discovery pipeline · benchmarks · heartbeat│
└─────────────────────────────────────────────┘
```

## Repository layout

| Path | Purpose |
| --- | --- |
| `apps/web` | Next.js app. The public landing page (`/`) shows a live tally of usable websites and the compute comparison against frontier models (OpenAI, Google, Anthropic, xAI, DeepSeek, Mistral); documentation is at `/app/docs`. Other surfaces: the admin dashboard (`/admin`: Overview, Action Explorer, Discovery, Workflow Studio, Executions, Compute, Analytics, Integrations, API Playground, Permissions, Settings), the consumer app (`/app`: search, plain-language forms and results, confirmation before anything that changes something) a business landing page with a live tally of usable websites (`/app/business`: self-serve API key, MCP and REST setup) and a searchable website directory (`/app/business/directory`) |
| `apps/api` | Fastify REST API, OpenAPI/Swagger, auth, rate limiting, repair scheduling |
| `apps/worker` | BullMQ consumers for discovery and benchmark jobs, heartbeats, graceful drain; benchmark CLI |
| `packages/shared-types` | Zod schemas, enums, DTOs, workflow DSL, queue contracts |
| `packages/database` | Drizzle schema + migrations, queries, Postgres-backed stores, credential vault, seed, shared runtime wiring |
| `packages/discovery-engine` | 9-stage discovery pipeline (authorize → inspect → identify → describe → generate → test → verify → publish → done) |
| `packages/workflow-compiler` | Typed JSON DSL validation, safe expression language (no `eval`), exploration-path compiler, canonical hashing |
| `packages/execution-engine` | Workflow interpreter, failure classification, AI exploration fallback, universal `ExecutionService` |
| `packages/verification-engine` | Evidence-based outcome verification, receipts |
| `packages/optimization-engine` | Wilson intervals, H(a) priority, route utility, amortisation, power-law fit, confidence policy |
| `packages/policy-engine` | SSRF/network policy, permissions, budgets, rate limiting, untrusted-content isolation, AES-256-GCM |
| `packages/model-provider` | Provider interface; Anthropic provider (structured outputs) and deterministic dev provider; pricing; usage metering |
| `packages/integrations` | Connector interface, REST/OpenAPI connector + cache, sandboxed browser, MCP server, protocol extension interfaces |
| `packages/sdk` | Typed TypeScript client (`IAEClient`) |
| `packages/site-agent` | The $0 site agent: finds agent-friendly sites, maps them, tests their actions live and writes skill files (`pnpm agent …`) |
| `skills/` | The skill library the agent wrote: one folder per site (`openapi.json`, `skill.json`, `SKILL.md`) plus `index.json` and the last run reports |
| `fixtures/test-services` | Five deterministic test services (commerce, calendar, documents, travel, subscriptions) with fault injection and a v1→v2 API change |
| `tests/unit`, `tests/integration` | Vitest suites |
| `scripts/demo.ts` | The end-to-end MVP demo, driven through the SDK |

## Quick start (local, no Docker)

Requirements: Node 22, pnpm 10, PostgreSQL 15+, Redis 7.

```bash
pnpm install
```

```bash
cp .env.example .env
```

Set `CREDENTIAL_ENCRYPTION_KEY` in `.env`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

```bash
set -a; . ./.env; set +a
```

```bash
pnpm db:migrate && pnpm db:seed
```

Start the test services, API, worker and dashboard (separate terminals, or `pnpm dev` for all of them):

```bash
pnpm --filter @iae/test-services dev
```

```bash
pnpm --filter @iae/api dev
```

```bash
pnpm --filter @iae/worker dev
```

```bash
pnpm --filter @iae/web dev
```

Then run the end-to-end demo (add `--benchmark` to also run the benchmark suite):

```bash
pnpm demo --benchmark
```

Dashboard: http://localhost:3000 · API: http://localhost:4000 · API docs: http://localhost:4000/docs

The seed prints two **development-only** API keys: an admin key (used server-side by the dashboard) and a `demo-agent` key with `actions:read`, `actions:execute`, `discovery:read` and `analytics:read`.

## Quick start (Docker Compose)

```bash
cp .env.example .env
```

Set `CREDENTIAL_ENCRYPTION_KEY` in `.env`, then:

```bash
docker compose up --build
```

Scale workers horizontally:

```bash
docker compose up --scale worker=4
```

`migrate` runs migrations and the seed once; `api` and `worker` wait for it. The worker image is based on the Playwright image so the sandboxed browser works.

## The site agent and skill library

The site agent finds websites that allow automated agents, maps them, works out which actions are possible, tests each action live and saves what it learned as a skill file. It needs no AI model and no paid service: the whole loop is rule-based and costs $0.

```
pnpm agent scout                 # read the public APIs.guru directory, learn every site that allows it
pnpm agent crawl --max-sites 600 # crawl the web from packages/site-agent/seeds/sites.txt, following links to new sites
pnpm agent map https://example.org        # map one site: robots.txt, pages, forms, search, published API docs
pnpm agent learn https://site/openapi.json
pnpm agent reindex               # apply the current quality rules and rebuild skills/index.json
```

For each site it:

1. **Finds** a machine-readable description: an OpenAPI or Swagger document, an AI plugin manifest, or an OpenSearch search box.
2. **Maps** the site: robots.txt (RFC 9309), a small breadth-first crawl, forms, search and links to other sites.
3. **Plans** the actions: it keeps read-only operations that need no account and no guessed record IDs. It drops housekeeping endpoints and template hosts.
4. **Tests** each action live: three calls, each of which must return 200 with a stable JSON shape and no error.
5. **Writes** `skills/<slug>/`. When the API starts it registers every skill (`specUrl: skill:<slug>`) and queues discovery. Every action is re-validated (5 live samples, Wilson lower bound ≥ 0.5) before it reaches the consumer app, the REST API or MCP.

It is polite by design. It sends one request at a time per host, waits at least a second between requests (longer if `Crawl-delay` asks), obeys robots.txt and identifies itself as `ActionEngineBot/0.1`. It only ever calls GET. It does not evade bot protection: no stealth browsers, CAPTCHA solving or IP rotation. Big platforms that block agents (Amazon, Expedia, social networks) are skipped.

Latest run (see `skills/_last-run.json` and `skills/_last-crawl.json`):

| | Checked | Learned |
| --- | --- | --- |
| APIs.guru directory | 1,089 APIs | 58 sites, 153 actions |
| Web crawl | 600 sites mapped, 24 API descriptions and 230 search boxes found | 8 sites, 29 actions |
| After quality rules | | **54 sites, 154 actions** in `skills/index.json` |

Most sites are skipped for honest reasons: 444 need an account or key, 148 are disallowed by robots.txt, 114 have no read operations, and 65 have no usable server address. Supporting sites that need a login (with the user's own credentials) is the next step.

**Daily run (free).** `.github/workflows/site-agent.yml` runs the agent every day at 09:17 UTC on GitHub Actions (free for public repositories), and can also be started from the Actions tab. Each run checks directory sites not checked in the last 30 days, continues the crawl from the previous day's frontier, and commits any new skills to `main`. Render then redeploys and publishes them. Progress is kept in `skills/_state.json`; commits that only change progress files don't trigger a redeploy.

Set `SKILLS_AUTODISCOVER=false` to stop the API from queuing skill discovery at startup, and `SKIP_SKILLS=true` to stop the seed from registering skills.

## The MVP flow

`pnpm demo` performs, via the public API only:

1. Discovery jobs on all five test services (deterministic provider, sandbox mode)
2. Sandbox validation on the workers: every candidate is executed `minSamples` times and promoted only if the Wilson lower bound clears the threshold
3. Publishing verified workflows as immutable versions
4. Keyword search (`track order shipment` → `commerce.orders.track`)
5. Execution through `POST /v1/executions`
6. Verification evidence and a hash-verifiable receipt
7. `POST /v1/demo/service-change {version: 2}`: demo-commerce moves tracking to `/v2/shipments/{id}` with a different response shape
8. Three consecutive **structural** failures, after which the workflow is disabled
9. A repair discovery job is queued automatically; the repaired v2 is validated in the sandbox and **waits for human approval** (never silently replaced)
10. Approval activates v2; execution succeeds; v1 is kept as `superseded`

Irreversible operations (`commerce.orders.cancel`, `travel.flights.book`) are **never executed by autonomous discovery**. They end as `awaiting_approval` candidates. A reviewer can publish one with `POST /v1/discovery/candidates/:id/publish`. It gets no reliability credit, and policy still requires a single-use human approval per execution.

Browser workflows: submit a discovery job with `target: {type: "website", url: "<test-services>/travel/ui"}`. The worker inspects `data-action` forms and compiles a Playwright workflow (`travel.flights.search_web`). That workflow is origin-locked and only clicks approved selectors. The page contains a prompt-injection canary that is treated as data.

## Developer API

All endpoints require `Authorization: Bearer iae_…` except `/health`, `/health/ready`, `/openapi.json` and `/docs`. Errors use `{ "error": { "code", "message", "details?" } }`.

| Method | Path | Scope |
| --- | --- | --- |
| GET | `/v1/services` · POST `/v1/services` · POST `/v1/services/:id/authorization` | actions:read · admin |
| GET | `/v1/actions` · `/v1/actions/facets` · `/v1/actions/:idOrKey` · POST `/v1/actions/search` | actions:read |
| POST/GET | `/v1/discovery/jobs` · GET `/v1/discovery/jobs/:id` · POST `/v1/discovery/jobs/:id/cancel` | discovery:write / discovery:read |
| POST | `/v1/discovery/candidates/:id/publish` | admin |
| POST | `/v1/ask`: one call for a whole question. Splits it into parts, finds a read-only action for each from the in-memory index and runs those that need no input together | actions:execute |
| POST/GET | `/v1/executions` (supports `Idempotency-Key`) · GET `/v1/executions/:id` · `/v1/executions/:id/receipt` | actions:execute / actions:read |
| GET/POST | `/v1/workflows/:id` · `/v1/workflows/:id/validate` · `/v1/workflows/:id/activate` (rollback) | actions:read / workflows:write |
| GET | `/v1/analytics` · `/v1/compute/status` · `/v1/benchmarks` · POST `/v1/benchmarks/run` | analytics:read / admin |
| GET/POST/DELETE | `/v1/approvals…` · `/v1/permissions…` · `/v1/agents…` · `/v1/api-keys/:id` · `/v1/audit-logs` | admin |
| GET | `/v1/integrations` | actions:read |
| POST | `/v1/demo/service-change` (only with `ENABLE_DEMO_ENDPOINTS=true`) | admin |

TypeScript SDK:

```ts
import { IAEClient } from "@iae/sdk";
const iae = new IAEClient({ baseUrl: "http://localhost:4000", apiKey: process.env.IAE_API_KEY! });
const { items } = await iae.searchActions({ query: "track order" });
const res = await iae.execute({ action: items[0]!.key, inputs: { orderId: "ORD-123" }, idempotencyKey: crypto.randomUUID() });
```

Hosted MCP endpoint: `POST /mcp` on the API (Streamable HTTP, stateless). Connect any MCP client that supports remote servers with `Authorization: Bearer <API key>`; every active action is exposed as a tool and runs through the normal execution path (scopes, grants, verification, receipts). Keys issued from `/app/business` can only search and run actions, and run in the sandbox environment.

Local MCP server, which exposes validated read-only and sandbox actions as MCP tools over stdio:

```bash
IAE_API_KEY=iae_... IAE_API_URL=http://localhost:4000 pnpm --filter @iae/integrations mcp
```

Export the OpenAPI document:

```bash
pnpm --filter @iae/api openapi openapi.json
```

## Testing

```bash
pnpm test
```

- **Unit** (`pnpm test:unit`, no infrastructure): Wilson/priority/utility/amortisation/power-law maths, SSRF guard (private ranges, DNS rebinding, metadata, operator allowlist), permission precedence, budgets, AES-GCM with AAD, prompt-injection boundaries, the expression grammar (rejects code), DSL validation (strictness, unknown operations, undefined refs, write verification, approved selectors, side-effect escalation), exploration-path compilation, evidence-based verification (model claims discarded, `UNKNOWN` for uncertain writes), receipt tamper detection, failure classification, interpreter behaviour (schema drift, write gating, idempotency keys, follow-up verification).
- **Integration** (`pnpm test:integration`): creates a fresh `iae_test` database, uses Redis DB 15, boots the test services, the API (via `inject`) and an in-process BullMQ worker running the production discovery processor. It covers auth/scopes, SSRF on service registration, unauthorised-service refusal, discovery → publish, execution, idempotency, receipt hash, input validation, sandbox-only write refusal, the full self-repair loop with approval and version history, single-use approval for irreversible operations, and analytics consistency. It is skipped with a warning if Postgres or Redis is unreachable. Override with `TEST_DATABASE_URL` / `TEST_REDIS_URL`.

## Deployment

- **Frontend → Vercel.** Project root `apps/web`, framework Next.js. Set `IAE_API_URL` (public URL of the API) and `IAE_DASHBOARD_API_KEY` as **server-side** environment variables. The browser only talks to `/api/iae/*`, a server route that attaches the key.
- **API, workers → any container platform** (Fly.io, Render, ECS, Cloud Run for the API, Kubernetes). Build with `docker build --target api .` and `--target worker .`. The API is stateless, so scale it horizontally behind a load balancer. Scale workers by replica count and `WORKER_CONCURRENCY`. Readiness probe: `/health/ready`.
- **Low-cost single-instance mode (Render Blueprint, `render.yaml`).** `EMBED_WORKER=true` runs the discovery/benchmark worker inside the API process and `EMBED_TEST_SERVICES=true` serves the five test services on `127.0.0.1` only. This gives a fixed-price demo stack (two starter web services, basic Postgres, free Key Value, about $20/month at Render list prices) with no autoscaling. It trades isolation for cost: a long discovery job shares CPU with API requests. For production, run `apps/worker` separately and set `EMBED_WORKER=false`.
- **PostgreSQL**: any managed Postgres 15+ (Neon, RDS, Cloud SQL). Run `pnpm db:migrate` (or `RUN_MIGRATIONS_ON_START=true` on one API instance) before rolling out.
- **Redis**: any managed Redis 7 (Upstash with TCP, ElastiCache, Memorystore). BullMQ needs a regular TCP connection.
- **Production settings**: unique `CREDENTIAL_ENCRYPTION_KEY` from a secret manager; `PRIVATE_HOST_ALLOWLIST` empty; `ENABLE_DEMO_ENDPOINTS=false`; do not run the seed (create orgs and keys through admin tooling); set `CORS_ORIGINS`; set `ANTHROPIC_API_KEY` only on the API and worker.

See `.env.example` for every variable.

## Architecture decisions

1. **Ports and adapters.** Engines define store interfaces (`ExecutionStore`, `DiscoveryStore`) and know nothing about Postgres; `packages/database` implements them. Engines are unit-testable and storage is swappable.
2. **Typed, constrained DSL instead of generated code.** Models produce JSON that must pass a strict Zod schema *and* static semantic checks: known operations, required arguments, defined references, side-effect escalation, verification requirements and approved selectors. Expressions use a small parser, never `eval`. No model-generated code is ever executed.
3. **Evidence-based verification.** `VERIFIED_SUCCESS` requires observable evidence (provider response + schema validation for reads; confirmation id, follow-up read or state change for writes). A model saying "done" is discarded. A write that was dispatched and then timed out is `UNKNOWN` and is never retried automatically.
4. **Reliability that means something.** Failures caused by the caller (validation, policy, budget, rate limit) are excluded from workflow reliability. Sandbox and production reliability are tracked separately. Promotion uses the Wilson lower bound, not the raw rate.
5. **Honest cost accounting.** The deterministic development provider reports *simulated* reference-priced token usage and every row it produces is labelled `deterministic`. The optional demo seeder labels its rows `seeded_demo`. Analytics are computed from stored records only. The scaling fit refuses to report a law with fewer than 8 points, and the amortisation break-even is finite only when compiled execution is actually cheaper.
6. **Double protection for distributed jobs.** BullMQ delivers jobs; a Postgres lease (`claimJob` / `renewLease`) guarantees one active processor per discovery job, and a crashed worker's lease expires so another can resume it. Workers hold no state.
7. **Self-repair never silently replaces.** Structural failures lower confidence and disable the workflow after a threshold; the repair job runs in the sandbox; the new version is a `candidate` that needs approval. All versions are immutable and kept, and any version can be re-activated (rollback).
8. **Security by construction.** Every outbound request goes through `guardedFetch`: domain allowlist, DNS resolution, private/metadata range blocking, manual redirect re-validation and response size caps. Credentials are AES-256-GCM encrypted with org-bound AAD and injected only at the connector layer. They are never sent to the frontend or to model prompts. Website and spec content is wrapped as untrusted data with unforgeable boundaries. Permissions are deny-by-default (deny > require_approval > allow), and irreversible production operations always need a human. API keys are stored as SHA-256 hashes, and every sensitive action is audit-logged.
9. **Provider abstraction.** `ModelProvider` has two implementations: Anthropic (structured outputs via JSON-schema `output_config`, re-validated with Zod, refusal and max-token handling, configurable model and effort, token and cost metering) and deterministic. The default model is `claude-opus-5-5` (`ANTHROPIC_MODEL`). Adding a provider means implementing one interface.

## Unfinished functionality and known limitations

- **Semantic search** is keyword-based (Postgres full-text + substring). The query is structured so a pgvector similarity term can be blended in; embeddings are not implemented.
- **Protocol extensions** (MCP *client*, A2A, WebMCP, OAuth delegation, Stripe, x402, agent identity/reputation) are documented TypeScript interfaces in `packages/integrations/src/extensions.ts` and are listed as `extension_interface` in `/v1/integrations`. They are not implemented. The REST/OpenAPI connector, the sandboxed browser and the MCP *server* are functional.
- **Live-model discovery** with the Anthropic provider is implemented, but the automated tests and demo use only the deterministic provider (no API key was used in development). Expect live runs to need prompt tuning for real-world sites.
- **Deterministic solvers** cannot compile every operation. For example, `calendar.events.delete` is rejected because the spec offers no follow-up read for strong write verification. That is the intended strict behaviour, but it means some actions are not discovered.
- **Sandbox validation** of stateful writes can be order-dependent (e.g. `subscriptions.resume` depends on a prior pause), so such candidates may be rejected on some runs.
- **Rate limiting** is per API process (in-memory `@fastify/rate-limit` and per-service token buckets). A shared Redis store is needed for strict global limits across many API replicas.
- **Multi-org administration** (org creation, user login/SSO for the dashboard) is not built. The dashboard uses one server-side admin key for the seeded organisation, although all data access is org-scoped by key.
- **Docker images** were authored but not built in the development environment (no Docker daemon there). The API and worker production bundles (`tsup`) were built and smoke-tested directly.
- **Human escalation** is modelled as a routing strategy (cost and latency estimate, approval queue), not an external task-assignment integration.
