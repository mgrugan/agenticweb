# St. Louis County GIS Service Center

Public records and map data published by St. Louis County GIS Service Center in the United States: CityBoundary, AGS Jurisdictions, NIBRS.

- **Category:** government
- **Website:** https://services2.arcgis.com/w657bnjzrjguNyOy/arcgis/rest/services
- **API:** https://services2.arcgis.com/w657bnjzrjguNyOy/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by St. Louis County GIS Service Center

`government.usgis_st_louis_count_services.list` · `GET /services` · passed 3/3 live tests, ~1388 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_st_louis_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AGS Jurisdictions (St. Louis County GIS Service Center)

`government.usgis_st_louis_count_top2.get` · `GET /services/AGS_Jurisdictions/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

Jurisdictions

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
  "action": "government.usgis_st_louis_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NIBRS (St. Louis County GIS Service Center)

`government.usgis_st_louis_count_top3.get` · `GET /services/crimedata2023_XYTableToPoint2/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

St. Louis County Police NIBRS crime data 2021-YTD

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
  "action": "government.usgis_st_louis_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/CityBoundary/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

