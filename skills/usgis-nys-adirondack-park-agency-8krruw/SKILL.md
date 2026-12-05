# NYS Adirondack Park Agency

Public records and map data published by NYS Adirondack Park Agency in the United States: Adirondack Park Boundary, Wetland Covertypes of the Adirondack Park (Features), Adirondack Park Municipal Land Class Statistics.

- **Category:** government
- **Website:** https://services2.arcgis.com/8krRUWgifzA4cgL3/arcgis/rest/services
- **API:** https://services2.arcgis.com/8krRUWgifzA4cgL3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYS Adirondack Park Agency

`government.usgis_nys_adirondack_services.list` · `GET /services` · passed 3/3 live tests, ~366 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nys_adirondack_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Adirondack Park Boundary (NYS Adirondack Park Agency)

`government.usgis_nys_adirondack_top1.get` · `GET /services/AdirondackParkBoundary/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

Boundary line of the New York State Adirondack Park.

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
  "action": "government.usgis_nys_adirondack_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wetland Covertypes of the Adirondack Park (Features) (NYS Adirondack Park Age…

`government.usgis_nys_adirondack_top2.get` · `GET /services/WetlandClassFeatures/FeatureServer/0/query` · passed 3/3 live tests, ~144 ms

Palustrine wetland areas of the New York State Adirondack Park.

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
  "action": "government.usgis_nys_adirondack_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Adirondack Park Municipal Land Class Statistics (NYS Adirondack Park Agency)

`government.usgis_nys_adirondack_top3.get` · `GET /services/AdirondackParkMuniLandClassStatistics/FeatureServer/0/query` · passed 3/3 live tests, ~182 ms

Statistics of State and Private Land Classification in the Adirondack Park of New York State.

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
  "action": "government.usgis_nys_adirondack_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NYS Adirondack Park Agency

`government.usgis_nys_adirondack_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AdirondackParkBoundary"` |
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
  "action": "government.usgis_nys_adirondack_rows.get",
  "inputs": {
    "service": "AdirondackParkBoundary",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

