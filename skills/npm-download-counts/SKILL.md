# npm Download Counts

See how many times a JavaScript package was downloaded last day, week or month, day by day or split by version, to measure adoption and compare tools.

- **Category:** developer
- **Website:** https://github.com/npm/registry/blob/main/docs/download-counts.md
- **API:** https://api.npmjs.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Last week's downloads of a package split by version

`developer.npm_download_counts_downloads.get` · `GET /versions/{package}/last-week` · passed 3/3 live tests, ~37 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `package` | yes | string | `"react"` |

Example:

```json
{
  "action": "developer.npm_download_counts_downloads.get",
  "inputs": {
    "package": "react"
  }
}
```

### Total downloads of a package over a period

`developer.npm_download_counts_downloads2.get` · `GET /downloads/point/{period}/{package}` · passed 3/3 live tests, ~23 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `period` | yes | string | `"last-week"` |
| `package` | yes | string | `"react"` |

Example:

```json
{
  "action": "developer.npm_download_counts_downloads2.get",
  "inputs": {
    "period": "last-week",
    "package": "react"
  }
}
```

### Downloads of a package day by day

`developer.npm_download_counts_downloads3.get` · `GET /downloads/range/{period}/{package}` · passed 3/3 live tests, ~25 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `period` | yes | string | `"last-month"` |
| `package` | yes | string | `"react"` |

Example:

```json
{
  "action": "developer.npm_download_counts_downloads3.get",
  "inputs": {
    "period": "last-month",
    "package": "react"
  }
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

