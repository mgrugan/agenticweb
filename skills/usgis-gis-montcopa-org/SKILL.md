# gis.montcopa.org

Public records and map data published by gis.montcopa.org in the United States: Montgomery County Trails, Montgomery County Municipal Zoning, Montgomery County Parks.

- **Category:** government
- **Website:** https://gis.montcopa.org/arcgis/rest/services
- **API:** https://gis.montcopa.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.montcopa.org

`government.usgis_gis_montcopa_services.list` · `GET /services` · passed 3/3 live tests, ~470 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_montcopa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Montgomery County Trails (gis.montcopa.org)

`government.usgis_gis_montcopa_top1.get` · `GET /services/Planning/Montgomery_County_Trails/FeatureServer/0/query` · passed 3/3 live tests, ~409 ms

Montgomery County Trails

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
  "action": "government.usgis_gis_montcopa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Montgomery County Municipal Zoning (gis.montcopa.org)

`government.usgis_gis_montcopa_top2.get` · `GET /services/Zoning/Montgomery_County_Municipal_Zoning/FeatureServer/11/query` · passed 3/3 live tests, ~775 ms

Montgomery County Municipal Zoning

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
  "action": "government.usgis_gis_montcopa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Montgomery County Parks (gis.montcopa.org)

`government.usgis_gis_montcopa_top3.get` · `GET /services/Planning/Montgomery_County_Parks/FeatureServer/0/query` · passed 3/3 live tests, ~489 ms

Montgomery County Parks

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
  "action": "government.usgis_gis_montcopa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.montcopa.org.

