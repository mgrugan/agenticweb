# syntax=docker/dockerfile:1.7
# Multi-target image for the Internet Action Engine monorepo.
#   docker build --target api .        Fastify API
#   docker build --target worker .     discovery/benchmark worker (includes Chromium for the sandboxed browser)
#   docker build --target web .        Next.js dashboard (standalone output)
#   docker build --target tools .      migrations, seed, test services, demo

ARG NODE_IMAGE=node:22-bookworm-slim
ARG PLAYWRIGHT_IMAGE=mcr.microsoft.com/playwright:v1.63.0-noble

FROM ${NODE_IMAGE} AS base
ENV PNPM_HOME=/pnpm PATH=/pnpm:$PATH CI=true NEXT_TELEMETRY_DISABLED=1
RUN corepack enable
WORKDIR /app

FROM base AS build
COPY . .
RUN pnpm install --frozen-lockfile \
 && pnpm --filter @iae/api build \
 && pnpm --filter @iae/worker build

# ---------------------------------------------------------------- API
FROM base AS api
ENV NODE_ENV=production
COPY --from=build /app /app
WORKDIR /app/apps/api
EXPOSE 4000
HEALTHCHECK --interval=10s --timeout=3s --retries=6 CMD node -e "fetch('http://127.0.0.1:4000/health/ready').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
USER node
CMD ["node", "dist/server.js"]

# ---------------------------------------------------------------- worker
FROM ${PLAYWRIGHT_IMAGE} AS worker
ENV NODE_ENV=production PLAYWRIGHT_BROWSERS_PATH=/ms-playwright
WORKDIR /app
COPY --from=build /app /app
WORKDIR /app/apps/worker
USER pwuser
CMD ["node", "dist/main.js"]

# ---------------------------------------------------------------- tools (migrate / seed / test services / demo)
FROM build AS tools
ENV NODE_ENV=development
WORKDIR /app
EXPOSE 4100
CMD ["pnpm", "--filter", "@iae/test-services", "start"]

# ---------------------------------------------------------------- web
FROM build AS web-build
ARG IAE_API_URL=http://api:4000
RUN pnpm --filter @iae/web build

FROM ${NODE_IMAGE} AS web
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
WORKDIR /app
COPY --from=web-build /app/apps/web/.next/standalone ./
COPY --from=web-build /app/apps/web/.next/static ./apps/web/.next/static
EXPOSE 3000
USER node
CMD ["node", "apps/web/server.js"]
