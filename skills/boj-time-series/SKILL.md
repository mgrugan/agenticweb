# Bank of Japan Time Series

Official Bank of Japan statistics, such as daily yen exchange rates and interest rates, looked up by database and series code.

- **Category:** finance
- **Website:** https://www.stat-search.boj.or.jp/info/api_manual_en.pdf
- **API:** https://www.stat-search.boj.or.jp
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### List of series in a database

`finance.boj_time_series_metadata.get` · `GET /api/v1/getMetadata` · passed 3/3 live tests, ~467 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"json"` |
| `lang` | no | string |  |
| `db` | yes | string | `"FM08"` |

Example:

```json
{
  "action": "finance.boj_time_series_metadata.get",
  "inputs": {
    "format": "json",
    "db": "FM08"
  }
}
```

### Values of a series over a period

`finance.boj_time_series_series.get` · `GET /api/v1/getDataCode` · passed 3/3 live tests, ~2357 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"json"` |
| `lang` | no | string |  |
| `db` | yes | string | `"FM08"` |
| `code` | yes | string | `"FXERD01"` |
| `startDate` | yes | string | `"202401"` |
| `endDate` | yes | string | `"202401"` |

Example:

```json
{
  "action": "finance.boj_time_series_series.get",
  "inputs": {
    "format": "json",
    "db": "FM08",
    "code": "FXERD01",
    "startDate": "202401",
    "endDate": "202401"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.stat-search.boj.or.jp.

