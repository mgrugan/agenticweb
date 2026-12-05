# City of Everett

Public records and map data published by City of Everett in the United States: NationalNightOut, CityLimitsIncorporated, UnincorporatedSnohomishCounty.

- **Category:** government
- **Website:** https://services1.arcgis.com/mSTD3tA4jNsbKhGv/arcgis/rest/services
- **API:** https://services1.arcgis.com/mSTD3tA4jNsbKhGv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Everett

`government.usgis_city_of_everet_services.list` · `GET /services` · passed 3/3 live tests, ~182 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_everet_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NationalNightOut (City of Everett)

`government.usgis_city_of_everet_top1.get` · `GET /services/NationalNightOut/FeatureServer/0/query` · passed 3/3 live tests, ~138 ms

Everett Washington National Night Out Parties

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
  "action": "government.usgis_city_of_everet_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CityLimitsIncorporated (City of Everett)

`government.usgis_city_of_everet_top2.get` · `GET /services/CityLimits/FeatureServer/1/query` · passed 3/3 live tests, ~102 ms

City limits from SnoCo, edited in ArcMap to match COE boundary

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
  "action": "government.usgis_city_of_everet_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### UnincorporatedSnohomishCounty (City of Everett)

`government.usgis_city_of_everet_top3.get` · `GET /services/UnincorporatedSnohomishCounty/FeatureServer/1/query` · passed 3/3 live tests, ~77 ms

This data set is a single polygon that provides the geographic extent and boundary of Unincorporated Snohomish County, Washington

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
  "action": "government.usgis_city_of_everet_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Everett

`government.usgis_city_of_everet_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~118 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NationalNightOut"` |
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
  "action": "government.usgis_city_of_everet_rows.get",
  "inputs": {
    "service": "NationalNightOut",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

