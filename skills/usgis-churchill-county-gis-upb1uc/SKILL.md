# Churchill County GIS

Public records and map data published by Churchill County GIS in the United States: CityofFallon, Address gdb, Churchill County Tax Parcels.

- **Category:** government
- **Website:** https://services2.arcgis.com/uPb1UC2HwTkBAlth/arcgis/rest/services
- **API:** https://services2.arcgis.com/uPb1UC2HwTkBAlth/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Churchill County GIS

`government.usgis_churchill_coun_services.list` · `GET /services` · passed 3/3 live tests, ~280 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_churchill_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CityofFallon (Churchill County GIS)

`government.usgis_churchill_coun_top1.get` · `GET /services/CityofFallon/FeatureServer/0/query` · passed 3/3 live tests, ~118 ms

This data is meant to show the City of Fallon Nevada boundary.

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
  "action": "government.usgis_churchill_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Address gdb (Churchill County GIS)

`government.usgis_churchill_coun_top2.get` · `GET /services/Address_gdb/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

Site Address Points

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
  "action": "government.usgis_churchill_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Churchill County Tax Parcels (Churchill County GIS)

`government.usgis_churchill_coun_top3.get` · `GET /services/Churchill_County_Tax_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

Representation of Tax Parcels in Churchill County Nevada,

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
  "action": "government.usgis_churchill_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Churchill County GIS

`government.usgis_churchill_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~27 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CityofFallon"` |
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
  "action": "government.usgis_churchill_coun_rows.get",
  "inputs": {
    "service": "CityofFallon",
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

