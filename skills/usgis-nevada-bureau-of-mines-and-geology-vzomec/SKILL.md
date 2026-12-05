# Nevada Bureau of Mines and Geology

Public records and map data published by Nevada Bureau of Mines and Geology in the United States: DataMap, EarthquakeLocations.

- **Category:** government
- **Website:** https://services1.arcgis.com/vzOMEctizHS6Qg17/arcgis/rest/services
- **API:** https://services1.arcgis.com/vzOMEctizHS6Qg17/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Nevada Bureau of Mines and Geology

`government.usgis_nevada_bureau_services.list` · `GET /services` · passed 3/3 live tests, ~110 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nevada_bureau_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DataMap (Nevada Bureau of Mines and Geology)

`government.usgis_nevada_bureau_top1.get` · `GET /services/DataMap/FeatureServer/1/query` · passed 3/3 live tests, ~129 ms

Data map for the Monte Cristo Range earthquake event page of the Nevada Earthquake Clearinghouse website.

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
  "action": "government.usgis_nevada_bureau_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### EarthquakeLocations (Nevada Bureau of Mines and Geology)

`government.usgis_nevada_bureau_top2.get` · `GET /services/EarthquakeLocations/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

Locations of mainshocks for events listed on "Earthquakes" page of Nevada Earthquake Clearinghouse.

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
  "action": "government.usgis_nevada_bureau_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Nevada Bureau of Mines and Geology

`government.usgis_nevada_bureau_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~75 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"DataMap"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_nevada_bureau_rows.get",
  "inputs": {
    "service": "DataMap",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

