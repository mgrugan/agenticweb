# Oregon Department of Fish and Wildlife

Public records and map data published by Oregon Department of Fish and Wildlife in the United States: Oregon Coastal Ports - 2021 Commercial Landings, OR Cnty 7c, NOAA CV Index Pt OR7c Coast.

- **Category:** government
- **Website:** https://services7.arcgis.com/tdHJEPlA4ngSGfpW/arcgis/rest/services
- **API:** https://services7.arcgis.com/tdHJEPlA4ngSGfpW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oregon Department of Fish and Wildlife

`government.usgis_oregon_departm_services.list` · `GET /services` · passed 3/3 live tests, ~175 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_oregon_departm_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Oregon Coastal Ports - 2021 Commercial Landings (Oregon Department of Fish an…

`government.usgis_oregon_departm_top1.get` · `GET /services/ODFW_Comm_Landings_Ports/FeatureServer/2/query` · passed 3/3 live tests, ~96 ms

ODFW_Comm_Landings_Ports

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
  "action": "government.usgis_oregon_departm_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OR Cnty 7c (Oregon Department of Fish and Wildlife)

`government.usgis_oregon_departm_top2.get` · `GET /services/OR_Cnty_7c/FeatureServer/1/query` · passed 3/3 live tests, ~95 ms

Oregon coastal county boundaries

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
  "action": "government.usgis_oregon_departm_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NOAA CV Index Pt OR7c Coast (Oregon Department of Fish and Wildlife)

`government.usgis_oregon_departm_top3.get` · `GET /services/NOAA_CV_Index_Pt_OR7c_Coast/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

NOAA Coastal Communities Vulnerability Index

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
  "action": "government.usgis_oregon_departm_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Oregon Department of Fish and Wildlife

`government.usgis_oregon_departm_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ODFW_Comm_Landings_Ports"` |
| `layer` | yes | integer | `2` |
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
  "action": "government.usgis_oregon_departm_rows.get",
  "inputs": {
    "service": "ODFW_Comm_Landings_Ports",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

