# CRAN R Package Downloads

See how often an R statistics package is downloaded, which R packages are downloaded most, and which are growing fastest.

- **Category:** developer
- **Website:** https://github.com/r-hub/cranlogs.app
- **API:** https://cranlogs.r-pkg.org
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### R packages with the fastest growing downloads this week

`developer.cran_download_logs_trends.get` · `GET /trending` · passed 3/3 live tests, ~170 ms

Example:

```json
{
  "action": "developer.cran_download_logs_trends.get",
  "inputs": {}
}
```

### Total downloads of an R package over a period

`developer.cran_download_logs_downloads.get` · `GET /downloads/total/{period}/{package}` · passed 3/3 live tests, ~119 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `period` | yes | string | `"last-month"` |
| `package` | yes | string | `"ggplot2"` |

Example:

```json
{
  "action": "developer.cran_download_logs_downloads.get",
  "inputs": {
    "period": "last-month",
    "package": "ggplot2"
  }
}
```

### Downloads of an R package day by day

`developer.cran_download_logs_downloads2.get` · `GET /downloads/daily/{period}/{package}` · passed 3/3 live tests, ~115 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `period` | yes | string | `"last-month"` |
| `package` | yes | string | `"ggplot2"` |

Example:

```json
{
  "action": "developer.cran_download_logs_downloads2.get",
  "inputs": {
    "period": "last-month",
    "package": "ggplot2"
  }
}
```

### Most downloaded R packages

`developer.cran_download_logs_charts.get` · `GET /top/{period}/{count}` · passed 3/3 live tests, ~111 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `period` | yes | string | `"last-week"` |
| `count` | yes | integer | `10` |

Example:

```json
{
  "action": "developer.cran_download_logs_charts.get",
  "inputs": {
    "period": "last-week",
    "count": 10
  }
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

