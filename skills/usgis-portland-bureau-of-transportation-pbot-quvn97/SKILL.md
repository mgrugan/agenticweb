# Portland Bureau of Transportation (PBOT)

Public records and map data published by Portland Bureau of Transportation (PBOT) in the United States: Portland Boundary Mask, MeterDistrictBoundaries, NETs Community Resiliency WFL1.

- **Category:** government
- **Website:** https://services.arcgis.com/quVN97tn06YNGj9s/arcgis/rest/services
- **API:** https://services.arcgis.com/quVN97tn06YNGj9s/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Portland Bureau of Transportation (PBOT)

`government.usgis_portland_burea_services.list` · `GET /services` · passed 3/3 live tests, ~1117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_portland_burea_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Portland Boundary Mask (Portland Bureau of Transportation (PBOT))

`government.usgis_portland_burea_top1.get` · `GET /services/pdx_mask/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

Mask of City of Portland intended to highlight Portland area for cartographic purposes.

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
  "action": "government.usgis_portland_burea_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MeterDistrictBoundaries (Portland Bureau of Transportation (PBOT))

`government.usgis_portland_burea_top2.get` · `GET /services/MeterDistrictBoundaries/FeatureServer/0/query` · passed 3/3 live tests, ~154 ms

Portland's parking meter district boundaries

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
  "action": "government.usgis_portland_burea_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NETs Community Resiliency WFL1 (Portland Bureau of Transportation (PBOT))

`government.usgis_portland_burea_top3.get` · `GET /services/NETs_Community_Resiliency_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

Online map for PBEM Neighborhood Emergency Teams.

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
  "action": "government.usgis_portland_burea_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Portland Bureau of Transportation (…

`government.usgis_portland_burea_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~137 ms

Get rows from any data layer published by Portland Bureau of Transportation (PBOT)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"pdx_mask"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_portland_burea_rows.get",
  "inputs": {
    "service": "pdx_mask",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

