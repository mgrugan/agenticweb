# West Virginia Geological and Economic Survey (WVGES)

Public records and map data published by West Virginia Geological and Economic Survey (WVGES) in the United States: Boundaries Political, Ohio Valley Geology 1957 WFL1, CAP Basemap Test2.

- **Category:** government
- **Website:** https://services5.arcgis.com/ebaQbZmMxGKkudW3/arcgis/rest/services
- **API:** https://services5.arcgis.com/ebaQbZmMxGKkudW3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by West Virginia Geological and Economic…

`government.usgis_west_virginia_services.list` · `GET /services` · passed 3/3 live tests, ~212 ms

List the map data services published by West Virginia Geological and Economic Survey (WVGES)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_west_virginia_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Boundaries Political (West Virginia Geological and Economic Survey (WVGES))

`government.usgis_west_virginia_top1.get` · `GET /services/Boundaries_Political/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

Boundaries for the State of West Virginia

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
  "action": "government.usgis_west_virginia_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ohio Valley Geology 1957 WFL1 (West Virginia Geological and Economic Survey (…

`government.usgis_west_virginia_top2.get` · `GET /services/Ohio_Valley_Geology_1957_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~701 ms

Map 1 from the 1957 study of the Geology and Economic Resources of the Ohio River Valley in West Virginia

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
  "action": "government.usgis_west_virginia_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CAP Basemap Test2 (West Virginia Geological and Economic Survey (WVGES))

`government.usgis_west_virginia_top3.get` · `GET /services/CAP_Basemap_Layers/FeatureServer/0/query` · passed 3/3 live tests, ~672 ms

CAP Basemap Layers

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
  "action": "government.usgis_west_virginia_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by West Virginia Geological and Econom…

`government.usgis_west_virginia_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~696 ms

Get rows from any data layer published by West Virginia Geological and Economic Survey (WVGES)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Boundaries_Political"` |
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
  "action": "government.usgis_west_virginia_rows.get",
  "inputs": {
    "service": "Boundaries_Political",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

