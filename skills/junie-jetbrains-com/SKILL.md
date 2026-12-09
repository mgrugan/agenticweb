# Junie by JetBrains — Public

Junie by JetBrains. AI Coding Agent. This specification covers only endpoints that an external client or agent can call without authentication: the site's machine-readable resource routes and the public, unauthenticated portion of the API proxied to the Junie Cloud backend under `/api/public/*`. Aut

- **Category:** web
- **Website:** https://junie.jetbrains.com
- **API:** https://junie.jetbrains.com
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### This OpenAPI document (JSON)

`web.junie_jetbrains_site.get` · `GET /openapi.json` · passed 3/3 live tests, ~239 ms

This OpenAPI document (JSON).

Example:

```json
{
  "action": "web.junie_jetbrains_site.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://junie.jetbrains.com.
Publishes llms.txt.

## Not used

- `/healthz`: housekeeping endpoint (health/version), not useful to people
- `/`: housekeeping endpoint (health/version), not useful to people
- `/api/public/no-auth/update-info`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/public/registry/{registry}/extensions`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/public/registry/{registry}/extensions/{name}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/sitemap.xml`: failed live test: not JSON
- `/robots.txt`: failed live test: not JSON
- `/llms.txt`: failed live test: not JSON

