# Artifact Hub (Helm charts and cloud-native packages)

Search Helm charts, operators and other Kubernetes packages.

- **Category:** developer
- **Website:** https://artifacthub.io/docs/api/
- **API:** https://artifacthub.io
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search packages

`developer.ref_artifact_hub_kubernetes.get` · `GET /api/v1/packages/search` · passed 3/3 live tests, ~135 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ts_query_web` | yes | string | `"airflow"` |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "developer.ref_artifact_hub_kubernetes.get",
  "inputs": {
    "ts_query_web": "airflow",
    "limit": 3
  }
}
```

## Site map

Crawled 2 page(s) on https://artifacthub.io.

