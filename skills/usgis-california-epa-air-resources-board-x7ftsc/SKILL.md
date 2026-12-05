# California EPA Air Resources Board

Public records and map data published by California EPA Air Resources Board in the United States: CCIRTS GGRF Project Map, California Air District Boundaries, Arvin -Lamont Stationary Source Emissions.

- **Category:** government
- **Website:** https://services6.arcgis.com/x7ftScCDR8g2kVFB/arcgis/rest/services
- **API:** https://services6.arcgis.com/x7ftScCDR8g2kVFB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California EPA Air Resources Board

`government.usgis_california_epa_services.list` · `GET /services` · passed 3/3 live tests, ~244 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_california_epa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CCIRTS GGRF Project Map (California EPA Air Resources Board)

`government.usgis_california_epa_top1.get` · `GET /services/CCIRTS_GGRF_Project_Map/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

GGRF Project Map for Cal Air Resources Board CCIRTS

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
  "action": "government.usgis_california_epa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### California Air District Boundaries (California EPA Air Resources Board)

`government.usgis_california_epa_top2.get` · `GET /services/Air_District_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~65 ms

California Air District Boundaries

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
  "action": "government.usgis_california_epa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Arvin -Lamont Stationary Source Emissions (California EPA Air Resources Board)

`government.usgis_california_epa_top3.get` · `GET /services/Stationary_Source_Emissions/FeatureServer/0/query` · passed 3/3 live tests, ~68 ms

The 2019 stationary source emissions data are compiled as part of the community emission inventory GIS repository for AB 617 communities.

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
  "action": "government.usgis_california_epa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California EPA Air Resources Board

`government.usgis_california_epa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CCIRTS_GGRF_Project_Map"` |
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
  "action": "government.usgis_california_epa_rows.get",
  "inputs": {
    "service": "CCIRTS_GGRF_Project_Map",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

