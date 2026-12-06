# Statistics Sweden (SCB) Statistical Database

Search Sweden's official statistics tables, read what each table contains, and pull the figures (population, labour market, prices, trade).

- **Category:** government
- **Website:** https://www.scb.se/en/services/open-data-api/pxwebapi/
- **API:** https://statistikdatabasen.scb.se
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get the variables and values of a table

`government.statistics_sweden_px_statistics.get` · `GET /api/v2/tables/{id}/metadata` · passed 3/3 live tests, ~486 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"TAB638"` |
| `lang` | yes | string | `"en"` |

Example:

```json
{
  "action": "government.statistics_sweden_px_statistics.get",
  "inputs": {
    "id": "TAB638",
    "lang": "en"
  }
}
```

### Get the default data selection of a table

`government.statistics_sweden_px_statistics2.get` · `GET /api/v2/tables/{id}/data` · passed 3/3 live tests, ~1422 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"TAB638"` |
| `lang` | yes | string | `"en"` |
| `outputFormat` | no | string |  |

Example:

```json
{
  "action": "government.statistics_sweden_px_statistics2.get",
  "inputs": {
    "id": "TAB638",
    "lang": "en"
  }
}
```

### Search statistics tables by keyword

`government.statistics_sweden_px_statistics.search` · `GET /api/v2/tables` · passed 3/3 live tests, ~693 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"population"` |
| `lang` | yes | string | `"en"` |
| `pageSize` | yes | integer | `5` |

Example:

```json
{
  "action": "government.statistics_sweden_px_statistics.search",
  "inputs": {
    "query": "population",
    "lang": "en",
    "pageSize": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.scb.se.
Forms found: 3 (0 search).

