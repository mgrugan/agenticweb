# OpenSSF Best Practices Badge

Which open-source projects have earned the OpenSSF Best Practices badge and how far they have got, as a signal of project maturity.

- **Category:** developer
- **Website:** https://www.bestpractices.dev/en/projects
- **API:** https://www.bestpractices.dev
- **robots.txt:** 109 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get a project's badge status and its answers to each criterion

`developer.openssf_best_practic_open_source.get` · `GET /projects/{projectId}.json` · passed 3/3 live tests, ~14 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `projectId` | yes | integer | `569` |

Example:

```json
{
  "action": "developer.openssf_best_practic_open_source.get",
  "inputs": {
    "projectId": 569
  }
}
```

### Search badge projects by name

`developer.openssf_best_practic_open_source.search` · `GET /projects.json` · passed 3/3 live tests, ~1088 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"kubernetes"` |

Example:

```json
{
  "action": "developer.openssf_best_practic_open_source.search",
  "inputs": {
    "q": "kubernetes"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.bestpractices.dev.
Forms found: 2 (1 search).

