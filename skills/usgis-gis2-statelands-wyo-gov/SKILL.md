# gis2.statelands.wyo.gov

Public records and map data published by gis2.statelands.wyo.gov in the United States: Wyoming BLM Roads, Wyoming Census All Roads, Wyoming USFS Roads.

- **Category:** government
- **Website:** https://gis2.statelands.wyo.gov/arcgis/rest/services
- **API:** https://gis2.statelands.wyo.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis2.statelands.wyo.gov

`government.usgis_gis2_stateland_services.list` · `GET /services` · passed 3/3 live tests, ~746 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis2_stateland_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Wyoming BLM Roads (gis2.statelands.wyo.gov)

`government.usgis_gis2_stateland_top1.get` · `GET /services/Hosted/BLM_Roads/FeatureServer/0/query` · passed 3/3 live tests, ~433 ms

This is a subset of the Wyoming USGS Detailed Roads feature layer. There is a filter on the ROUTE_NUMB field that contains 'BLM.'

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
  "action": "government.usgis_gis2_stateland_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wyoming Census All Roads (gis2.statelands.wyo.gov)

`government.usgis_gis2_stateland_top2.get` · `GET /services/Hosted/CensusAllRoads/FeatureServer/0/query` · passed 3/3 live tests, ~62 ms

This data set depicts all roads in Wyoming as published by the Census Bureau. This data is not intended to be used in network analyses and has not undergone any topological corrections. Route Type Codes and Route Type Code Descriptions: C-County I -Interstate M-Common Name O-Other S-State recognize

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
  "action": "government.usgis_gis2_stateland_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wyoming USFS Roads (gis2.statelands.wyo.gov)

`government.usgis_gis2_stateland_top3.get` · `GET /services/Hosted/USFS_Roads/FeatureServer/0/query` · passed 3/3 live tests, ~436 ms

Existing Forest Service roads with attributes representing their characteristics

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
  "action": "government.usgis_gis2_stateland_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis2.statelands.wyo.gov.

