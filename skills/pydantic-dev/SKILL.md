# Pydantic API Discovery

Pydantic Logfire is region-partitioned. This document does not describe the Logfire API directly — it advertises a single discovery endpoint that lists the per-region OpenAPI specifications. - **US region**: https://logfire-us.pydantic.dev/api/openapi.json - **EU region**: https://logfire-eu.pydanti

- **Category:** web
- **Website:** https://pydantic.dev
- **API:** https://pydantic.dev/api/v1
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List available API specifications

`web.pydantic_discovery.list` · `GET /specs` · passed 3/3 live tests, ~381 ms

Returns a list of region-specific OpenAPI specifications for the Pydantic Logfire API. Use the `openapi_url` of each entry to fetch the full per-region specification.

Example:

```json
{
  "action": "web.pydantic_discovery.list",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://pydantic.dev.
Forms found: 1 (0 search).
Publishes llms.txt.

