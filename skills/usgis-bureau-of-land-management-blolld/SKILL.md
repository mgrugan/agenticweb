# Bureau of Land Management

Public records and map data published by Bureau of Land Management in the United States: PNWBBA SurveyLocations 18 22, WMC Regional Coordinators, Obscured Sensitive Monarch Overwintering Site Boundaries.

- **Category:** government
- **Website:** https://services5.arcgis.com/blOLLDKGIKLkf1Bv/arcgis/rest/services
- **API:** https://services5.arcgis.com/blOLLDKGIKLkf1Bv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Bureau of Land Management

`government.usgis_bureau_of_land_services.list` · `GET /services` · passed 3/3 live tests, ~1169 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bureau_of_land_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PNWBBA SurveyLocations 18 22 (Bureau of Land Management)

`government.usgis_bureau_of_land_top1.get` · `GET /services/PNWBBA_SurveyLocations_18_22/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

All Survey Locations for the PNWBBA and associated bees.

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
  "action": "government.usgis_bureau_of_land_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WMC Regional Coordinators (Bureau of Land Management)

`government.usgis_bureau_of_land_top2.get` · `GET /services/WTMC_Regional_Coordinators/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Regional Coordinators for the Western Monarch Count, listed for areas in California and Arizona, USA, and Baja California, MX.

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
  "action": "government.usgis_bureau_of_land_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Obscured Sensitive Monarch Overwintering Site Boundaries (Bureau of Land Mana…

`government.usgis_bureau_of_land_top3.get` · `GET /services/Obscured_Sensitive_Monarch_Overwintering_Site_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

Obscured boundaries for sensitive overwintering sites for western monarchs in California and Arizona, USA, and Baja California, MX, from 1997 to present.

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
  "action": "government.usgis_bureau_of_land_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Bureau of Land Management

`government.usgis_bureau_of_land_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~682 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PNWBBA_SurveyLocations_18_22"` |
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
  "action": "government.usgis_bureau_of_land_rows.get",
  "inputs": {
    "service": "PNWBBA_SurveyLocations_18_22",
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

