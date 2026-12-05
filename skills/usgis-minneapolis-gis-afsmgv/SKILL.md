# Minneapolis GIS

Public records and map data published by Minneapolis GIS in the United States: Minneapolis Limits Mask, Shots Fired Last30Days, Police Incidents 2019.

- **Category:** government
- **Website:** https://services.arcgis.com/afSMGVsC7QlRK1kZ/arcgis/rest/services
- **API:** https://services.arcgis.com/afSMGVsC7QlRK1kZ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Minneapolis GIS

`government.usgis_minneapolis_gi_services.list` · `GET /services` · passed 3/3 live tests, ~2610 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_minneapolis_gi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Minneapolis Limits Mask (Minneapolis GIS)

`government.usgis_minneapolis_gi_top1.get` · `GET /services/MinneapolisLimitsMask/FeatureServer/0/query` · passed 3/3 live tests, ~75 ms

Masks out the City of Minneapolis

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
  "action": "government.usgis_minneapolis_gi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Shots Fired Last30Days (Minneapolis GIS)

`government.usgis_minneapolis_gi_top2.get` · `GET /services/Shots_Fired_Last30Days/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

Gunfire Activity for the Minneapolis Police Department. Please note that the Reported_Date times shown are in UTC time (not local time).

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
  "action": "government.usgis_minneapolis_gi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Police Incidents 2019 (Minneapolis GIS)

`government.usgis_minneapolis_gi_top3.get` · `GET /services/Police_Incidents_2019/FeatureServer/0/query` · passed 3/3 live tests, ~126 ms

Police Incidents for 2019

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
  "action": "government.usgis_minneapolis_gi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Minneapolis GIS

`government.usgis_minneapolis_gi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~86 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MinneapolisLimitsMask"` |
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
  "action": "government.usgis_minneapolis_gi_rows.get",
  "inputs": {
    "service": "MinneapolisLimitsMask",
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

