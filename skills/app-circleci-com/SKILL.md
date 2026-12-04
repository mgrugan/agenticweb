# CircleCI Public

Discovery-oriented endpoints that expose machine-readable API context for AI agents.

- **Category:** web
- **Website:** https://app.circleci.com
- **API:** https://circleci.com
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get the RFC 9727 API catalog

`web.app_circleci_api_catalog.get` · `GET /.well-known/api-catalog` · passed 3/3 live tests, ~679 ms

Example:

```json
{
  "action": "web.app_circleci_api_catalog.get",
  "inputs": {}
}
```

### Get the full CircleCI Public API OpenAPI specification

`web.app_circleci_fullopenapi.get` · `GET /fullopenapi.json` · passed 3/3 live tests, ~85 ms

Example:

```json
{
  "action": "web.app_circleci_fullopenapi.get",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://app.circleci.com.

## Not used

- `/docs/api/v3/index.md`: failed live test: not JSON
- `/docs/api/v3/llms.txt`: failed live test: not JSON
- `/llms.txt`: failed live test: not JSON

