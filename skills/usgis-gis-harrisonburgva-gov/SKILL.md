# City of Harrisonburg

Public records and map data published by City of Harrisonburg in the United States: Real Estate and Ownership, Easement, City Addresses Data Download.

- **Category:** government
- **Website:** https://gis.harrisonburgva.gov/arcgis/rest/services
- **API:** https://gis.harrisonburgva.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Harrisonburg

`government.usgis_gis_harrisonbu_services.list` · `GET /services` · passed 3/3 live tests, ~114 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_harrisonbu_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Real Estate and Ownership (City of Harrisonburg)

`government.usgis_gis_harrisonbu_top1.get` · `GET /services/CityServices/Real_Estate_and_Ownership/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

The Real Estate and Ownership layer represents the Real Estate layer dissolved by owner and is used as the basis for real estate tax billing.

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
  "action": "government.usgis_gis_harrisonbu_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Addresses Data Download (City of Harrisonburg)

`government.usgis_gis_harrisonbu_top3.get` · `GET /services/DataHub/City_Addresses_Data_Download/FeatureServer/0/query` · passed 3/3 live tests, ~143 ms

Publicly accessible address point layer for the City of Harrisonburg, Virginia, provided through the City’s data download hub for reference, mapping, and general public use.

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
  "action": "government.usgis_gis_harrisonbu_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.harrisonburgva.gov.

## Not used

- `/services/CityServices/Basemap/MapServer/1/query`: failed live test: timeout

