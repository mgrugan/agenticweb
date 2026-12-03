# CircleCI Public

Discovery-oriented endpoints that expose machine-readable API context for AI agents.

- **Category:** web
- **Website:** https://circleci.com
- **API:** https://circleci.com
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get the RFC 9727 API catalog

`web.circleci_api_catalog.get` · `GET /.well-known/api-catalog` · passed 3/3 live tests, ~62 ms

Example:

```json
{
  "action": "web.circleci_api_catalog.get",
  "inputs": {}
}
```

### Get the full CircleCI Public API OpenAPI specification

`web.circleci_fullopenapi.get` · `GET /fullopenapi.json` · passed 3/3 live tests, ~745 ms

Example:

```json
{
  "action": "web.circleci_fullopenapi.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://circleci.com.
Publishes llms.txt.

## Not used

- `/docs/api/v3/index.md`: failed live test: not JSON
- `/docs/api/v3/llms.txt`: failed live test: not JSON
- `/llms.txt`: failed live test: not JSON

