# City of Marion

Public records and map data published by City of Marion in the United States: Marion Water Distribution Network, AIA Sewer Map WFL1, Building Footprint.

- **Category:** government
- **Website:** https://services3.arcgis.com/q5DjgI77eZ9vJ4mD/arcgis/rest/services
- **API:** https://services3.arcgis.com/q5DjgI77eZ9vJ4mD/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Marion

`government.usgis_city_of_marion_services.list` · `GET /services` · passed 3/3 live tests, ~100 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_marion_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Marion Water Distribution Network (City of Marion)

`government.usgis_city_of_marion_top1.get` · `GET /services/MarionWaterDistributionNetwork/FeatureServer/0/query` · passed 3/3 live tests, ~149 ms

Map layers that represent the City of Marion water distribution network with cartography designed for web and mobile devices.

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
  "action": "government.usgis_city_of_marion_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AIA Sewer Map WFL1 (City of Marion)

`government.usgis_city_of_marion_top2.get` · `GET /services/AIA_Sewer_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

AIA sewer infrastructure completed 2019.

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
  "action": "government.usgis_city_of_marion_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Marion

`government.usgis_city_of_marion_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~162 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MarionWaterDistributionNetwork"` |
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
  "action": "government.usgis_city_of_marion_rows.get",
  "inputs": {
    "service": "MarionWaterDistributionNetwork",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/Building_Footprint/FeatureServer/0/query`: failed live test: site returned an error

