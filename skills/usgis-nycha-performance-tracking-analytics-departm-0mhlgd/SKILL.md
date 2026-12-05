# NYCHA Performance Tracking & Analytics Department (PTAD)

Public records and map data published by NYCHA Performance Tracking & Analytics Department (PTAD) in the United States: REES All Services 10 05 2016, NYCHA Developments, NYCHA Address Points/Building Entrances.

- **Category:** government
- **Website:** https://services1.arcgis.com/0mhlGDIUKwQF6tnJ/arcgis/rest/services
- **API:** https://services1.arcgis.com/0mhlGDIUKwQF6tnJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYCHA Performance Tracking & Analytic…

`government.usgis_nycha_performa_services.list` · `GET /services` · passed 3/3 live tests, ~191 ms

List the map data services published by NYCHA Performance Tracking & Analytics Department (PTAD)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nycha_performa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### REES All Services 10 05 2016 (NYCHA Performance Tracking & Analytics Departme…

`government.usgis_nycha_performa_top1.get` · `GET /services/REES_All_Services_10_05_2016/FeatureServer/2/query` · passed 3/3 live tests, ~125 ms

REES Partner Services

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
  "action": "government.usgis_nycha_performa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NYCHA Address Points/Building Entrances (NYCHA Performance Tracking & Analyti…

`government.usgis_nycha_performa_top3.get` · `GET /services/NYCHA_Building_Entrances/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

Point features representing addresses/building entrances at NYCHA developments based on the PTAD Property Directory.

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
  "action": "government.usgis_nycha_performa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NYCHA Performance Tracking & Analyt…

`government.usgis_nycha_performa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~75 ms

Get rows from any data layer published by NYCHA Performance Tracking & Analytics Department (PTAD)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"REES_All_Services_10_05_2016"` |
| `layer` | yes | integer | `2` |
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
  "action": "government.usgis_nycha_performa_rows.get",
  "inputs": {
    "service": "REES_All_Services_10_05_2016",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/NYCHA_developments_public2017/FeatureServer/0/query`: failed live test: site returned an error

