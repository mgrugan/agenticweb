# Statistics Sweden (SCB) Statistical Database

Search Statistics Sweden's official tables (population, labour market, business, prices, national accounts) and pull the figures as JSON-stat.

- **Category:** data
- **Website:** https://www.scb.se/en/services/open-data-api/pxwebapi/
- **API:** https://api.scb.se
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Swedish official statistics tables by keyword

`data.scb_statistics_swede_statistics.search` · `GET /ov0104/v2beta/api/v2/tables` · passed 3/3 live tests, ~133 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"population"` |
| `pageSize` | no | integer | `5` |
| `lang` | no | string |  |

Example:

```json
{
  "action": "data.scb_statistics_swede_statistics.search",
  "inputs": {
    "query": "population",
    "pageSize": 5
  }
}
```

### Get a table's title, time coverage and last update

`data.scb_statistics_swede_statistics.get` · `GET /ov0104/v2beta/api/v2/tables/{tableId}` · passed 3/3 live tests, ~133 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `tableId` | yes | string | `"TAB638"` |
| `lang` | no | string |  |

Example:

```json
{
  "action": "data.scb_statistics_swede_statistics.get",
  "inputs": {
    "tableId": "TAB638"
  }
}
```

### Get a table's default selection of figures as JSON-stat

`data.scb_statistics_swede_statistics2.get` · `GET /ov0104/v2beta/api/v2/tables/{tableId}/data` · passed 3/3 live tests, ~1399 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `tableId` | yes | string | `"TAB638"` |
| `outputFormat` | yes | string | `"json-stat2"` |
| `lang` | no | string |  |

Example:

```json
{
  "action": "data.scb_statistics_swede_statistics2.get",
  "inputs": {
    "tableId": "TAB638",
    "outputFormat": "json-stat2"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.scb.se.
Forms found: 3 (0 search).

