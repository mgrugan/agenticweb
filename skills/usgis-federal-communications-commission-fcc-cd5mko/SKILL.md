# Federal Communications Commission (FCC)

Public records and map data published by Federal Communications Commission (FCC) in the United States: Oregon Highways, OceanShores3 AllTsunamiMaps, Hospitals OHA.

- **Category:** government
- **Website:** https://services1.arcgis.com/CD5mKowwN6nIaqd8/arcgis/rest/services
- **API:** https://services1.arcgis.com/CD5mKowwN6nIaqd8/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Oregon Highways (Federal Communications Commission (FCC))

`government.usgis_federal_commun_top1.get` · `GET /services/Infrastructure_HVRA_Source_Data_highwaynet/FeatureServer/0/query` · passed 3/3 live tests, ~63 ms

Source data for the Oregon Highway Network (2017)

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
  "action": "government.usgis_federal_commun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OceanShores3 AllTsunamiMaps (Federal Communications Commission (FCC))

`government.usgis_federal_commun_top2.get` · `GET /services/OceanShores3_AllTsunamiMaps/FeatureServer/1/query` · passed 3/3 live tests, ~122 ms

This contains all of Ocean Shores Group 3 and WAEMD's 201 VES sites and evacuation time maps, along with complimentary data.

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
  "action": "government.usgis_federal_commun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Hospitals OHA (Federal Communications Commission (FCC))

`government.usgis_federal_commun_top3.get` · `GET /services/Hospitals_OHA/FeatureServer/0/query` · passed 3/3 live tests, ~62 ms

This data was created by PSU-CSAR for DEQ OR-IRIS for the purpose of assisting with emergency management.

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
  "action": "government.usgis_federal_commun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Federal Communications Commission (…

`government.usgis_federal_commun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~62 ms

Get rows from any data layer published by Federal Communications Commission (FCC)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Infrastructure_HVRA_Source_Data_highwaynet"` |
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
  "action": "government.usgis_federal_commun_rows.get",
  "inputs": {
    "service": "Infrastructure_HVRA_Source_Data_highwaynet",
    "layer": 0,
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

- `/services`: failed live test: response exceeds 1000000 bytes

