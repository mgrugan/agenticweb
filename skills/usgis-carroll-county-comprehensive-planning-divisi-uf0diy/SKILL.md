# Carroll County Comprehensive Planning Division

Public records and map data published by Carroll County Comprehensive Planning Division in the United States: Parcels CarrollCounty, AddressPoints CarrollCounty, Boundary CarrollCounty.

- **Category:** government
- **Website:** https://services.arcgis.com/Uf0DiYpD9NOFO5YH/arcgis/rest/services
- **API:** https://services.arcgis.com/Uf0DiYpD9NOFO5YH/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Carroll County Comprehensive Planning…

`government.usgis_carroll_county_services.list` · `GET /services` · passed 3/3 live tests, ~367 ms

List the map data services published by Carroll County Comprehensive Planning Division

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_carroll_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels CarrollCounty (Carroll County Comprehensive Planning Division)

`government.usgis_carroll_county_top1.get` · `GET /services/Parcels_CarrollCounty/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

Parcels for Carroll County, Maryland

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
  "action": "government.usgis_carroll_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AddressPoints CarrollCounty (Carroll County Comprehensive Planning Division)

`government.usgis_carroll_county_top2.get` · `GET /services/AddressPoints_CarrollCounty/FeatureServer/0/query` · passed 3/3 live tests, ~675 ms

Address Points Carroll County, Maryland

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
  "action": "government.usgis_carroll_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Boundary CarrollCounty (Carroll County Comprehensive Planning Division)

`government.usgis_carroll_county_top3.get` · `GET /services/Boundary_CarrollCounty/FeatureServer/0/query` · passed 3/3 live tests, ~144 ms

Boundary Carroll County, Maryland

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
  "action": "government.usgis_carroll_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Carroll County Comprehensive Planni…

`government.usgis_carroll_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~791 ms

Get rows from any data layer published by Carroll County Comprehensive Planning Division

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels_CarrollCounty"` |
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
  "action": "government.usgis_carroll_county_rows.get",
  "inputs": {
    "service": "Parcels_CarrollCounty",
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

