# Kentuckiana Regional Planning & Development Agency

Public records and map data published by Kentuckiana Regional Planning & Development Agency in the United States: RedFlag 2, Critical Infrastructure KIPDA HMP All, KYHouseSenateDistricts.

- **Category:** government
- **Website:** https://services5.arcgis.com/SRuaqVyoD8TEQJga/arcgis/rest/services
- **API:** https://services5.arcgis.com/SRuaqVyoD8TEQJga/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Kentuckiana Regional Planning & Devel…

`government.usgis_kentuckiana_re_services.list` · `GET /services` · passed 3/3 live tests, ~738 ms

List the map data services published by Kentuckiana Regional Planning & Development Agency

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_kentuckiana_re_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RedFlag 2 (Kentuckiana Regional Planning & Development Agency)

`government.usgis_kentuckiana_re_top1.get` · `GET /services/RedFlag_2/FeatureServer/0/query` · passed 3/3 live tests, ~205 ms

Red FLag Issues 2 points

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
  "action": "government.usgis_kentuckiana_re_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Critical Infrastructure KIPDA HMP All (Kentuckiana Regional Planning & Develo…

`government.usgis_kentuckiana_re_top2.get` · `GET /services/Critical_Infrastructure_KIPDA_HMP_All/FeatureServer/2/query` · passed 3/3 live tests, ~97 ms

Critical Infrastructure Identified for the purpose of the 2021 KIDPA Hazard Mitigation Plan Update within Bullitt, Henry, Oldham, Shelby, Spencer, and Trimble counties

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
  "action": "government.usgis_kentuckiana_re_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### KYHouseSenateDistricts (Kentuckiana Regional Planning & Development Agency)

`government.usgis_kentuckiana_re_top3.get` · `GET /services/KYHouseSenateDistricts/FeatureServer/0/query` · passed 3/3 live tests, ~189 ms

Kentucky House and Senate Layers 2020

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
  "action": "government.usgis_kentuckiana_re_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Kentuckiana Regional Planning & Dev…

`government.usgis_kentuckiana_re_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~60 ms

Get rows from any data layer published by Kentuckiana Regional Planning & Development Agency

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"RedFlag_2"` |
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
  "action": "government.usgis_kentuckiana_re_rows.get",
  "inputs": {
    "service": "RedFlag_2",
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

