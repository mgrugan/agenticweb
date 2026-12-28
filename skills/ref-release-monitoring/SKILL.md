# Anitya Release Monitoring (Fedora)

Find the latest upstream versions of an open-source project across package ecosystems.

- **Category:** developer
- **Website:** https://release-monitoring.org/static/docs/api.html
- **API:** https://release-monitoring.org
- **robots.txt:** 0 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Projects by name with their versions

`developer.ref_release_monitori_versions.list` · `GET /api/v2/projects/` · passed 3/3 live tests, ~1701 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"curl"` |

Example:

```json
{
  "action": "developer.ref_release_monitori_versions.list",
  "inputs": {
    "name": "curl"
  }
}
```

## Site map

Crawled 3 page(s) on https://release-monitoring.org.
Forms found: 3 (3 search).

