# Mecklenburg County Land Records Management.

Public records and map data published by Mecklenburg County Land Records Management. in the United States: FAA StadiumsBuffer, FIFA Stadiums, cUAS Task Force Municipal Boundaries.

- **Category:** government
- **Website:** https://services5.arcgis.com/DzCDf9ACTMZgB0Wd/arcgis/rest/services
- **API:** https://services5.arcgis.com/DzCDf9ACTMZgB0Wd/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Mecklenburg County Land Records Manag…

`government.usgis_mecklenburg_co_services.list` · `GET /services` · passed 3/3 live tests, ~356 ms

List the map data services published by Mecklenburg County Land Records Management.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mecklenburg_co_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### FIFA Stadiums (Mecklenburg County Land Records Management.)

`government.usgis_mecklenburg_co_top2.get` · `GET /services/FIFA_Stadiums_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

Feature layer for Kansas City, MO.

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
  "action": "government.usgis_mecklenburg_co_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CUAS Task Force Municipal Boundaries (Mecklenburg County Land Records Managem…

`government.usgis_mecklenburg_co_top3.get` · `GET /services/cUAS_Task_Force_Municipal_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

Feature layer for Michigan cUAS Task Force (Michigan).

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
  "action": "government.usgis_mecklenburg_co_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/FAA_StadiumsBuffer/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

