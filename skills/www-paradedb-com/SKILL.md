# ParadeDB Cloud

All JSON timestamps use RFC 3339 in UTC with exactly three fractional digits (millisecond precision). ## API versioning Pin requests to version 1 with `?api_version=1`. Requests without the parameter currently use version 1. Unsupported versions return HTTP 400.

- **Category:** web
- **Website:** https://www.paradedb.com
- **API:** https://api.paradedb.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Retrieve the OpenAPI specification as JSON

`web.www_paradedb_openapi.get` · `GET /openapi.json` · passed 3/3 live tests, ~139 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `api_version` | no | string (1) |  |

Example:

```json
{
  "action": "web.www_paradedb_openapi.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://www.paradedb.com.
Publishes llms.txt.

## Not used

- `/organizations/{org_id}`: requires authentication
- `/organizations/{org_id}/clusters`: requires authentication
- `/organizations/{org_id}/clusters/{cluster_id}`: requires authentication
- `/organizations/{org_id}/clusters/{cluster_id}/backups`: requires authentication
- `/organizations/{org_id}/clusters/{cluster_id}/changes`: requires authentication
- `/organizations/{org_id}/clusters/{cluster_id}/changes/{change_id}`: requires authentication
- `/organizations/{org_id}/clusters/{cluster_id}/indexes`: requires authentication
- `/organizations/{org_id}/clusters/{cluster_id}/networking`: requires authentication
- `/organizations/{org_id}/clusters/{cluster_id}/postgres-parameters`: requires authentication
- `/organizations/{org_id}/instance-types`: requires authentication
- `/organizations/{org_id}/members`: requires authentication
- `/organizations/{org_id}/regions`: requires authentication
- `/whoami`: requires authentication
- `/openapi.yaml`: failed live test: not JSON

