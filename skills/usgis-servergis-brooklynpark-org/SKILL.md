# Hennepin County

Public records and map data published by Hennepin County in the United States: Election Districts, Businesses.

- **Category:** government
- **Website:** https://servergis.brooklynpark.org/arcgis/rest/services
- **API:** https://servergis.brooklynpark.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Hennepin County

`government.usgis_servergis_broo_services.list` · `GET /services` · passed 3/3 live tests, ~537 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_servergis_broo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Election Districts (Hennepin County)

`government.usgis_servergis_broo_top1.get` · `GET /services/Public/Districts_Zones/MapServer/0/query` · passed 3/3 live tests, ~44 ms

Brooklyn Park's election wards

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
  "action": "government.usgis_servergis_broo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Businesses (Hennepin County)

`government.usgis_servergis_broo_top2.get` · `GET /services/Public/Places/MapServer/19/query` · passed 3/3 live tests, ~416 ms

Businesses in Brooklyn Park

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
  "action": "government.usgis_servergis_broo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://servergis.brooklynpark.org.

