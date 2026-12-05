# agisprodvm.washco.utah.gov

Public records and map data published by agisprodvm.washco.utah.gov in the United States: Parcels, Municipalities.

- **Category:** government
- **Website:** https://agisprodvm.washco.utah.gov/arcgis/rest/services
- **API:** https://agisprodvm.washco.utah.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by agisprodvm.washco.utah.gov

`government.usgis_agisprodvm_was_services.list` · `GET /services` · passed 3/3 live tests, ~764 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_agisprodvm_was_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels (agisprodvm.washco.utah.gov)

`government.usgis_agisprodvm_was_top1.get` · `GET /services/Parcels/MapServer/0/query` · passed 3/3 live tests, ~440 ms

https://agisprodvm.washco.utah.gov/arcgis/rest/services/Parcels/MapServer/0

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_agisprodvm_was_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Municipalities (agisprodvm.washco.utah.gov)

`government.usgis_agisprodvm_was_top2.get` · `GET /services/Boundaries/MapServer/0/query` · passed 3/3 live tests, ~713 ms

https://agisprodvm.washco.utah.gov/arcgis/rest/services/Boundaries/MapServer/1

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_agisprodvm_was_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://agisprodvm.washco.utah.gov.

