# swidrdc.org

Public records and map data published by swidrdc.org in the United States: Crash Data, Preliminary Plats (Entitlements), Regional Building Permits.

- **Category:** government
- **Website:** https://swidrdc.org/arcgis/rest/services
- **API:** https://swidrdc.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by swidrdc.org

`government.usgis_swidrdc_services.list` · `GET /services` · passed 3/3 live tests, ~52 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_swidrdc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Crash Data (swidrdc.org)

`government.usgis_swidrdc_top1.get` · `GET /services/COMPASSData/CrashData/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

Crash Data from Idaho Transportation Department (ITD)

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
  "action": "government.usgis_swidrdc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Preliminary Plats (Entitlements) (swidrdc.org)

`government.usgis_swidrdc_top2.get` · `GET /services/COMPASSData/PreliminaryPlats/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

Preliminary Plats, otherwise officially known as Entitlements, are compiled from COMPASS Member agencies.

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
  "action": "government.usgis_swidrdc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Regional Building Permits (swidrdc.org)

`government.usgis_swidrdc_top3.get` · `GET /services/CompassMembers/Demographics_TAZForecast_Permits/FeatureServer/0/query` · passed 3/3 live tests, ~243 ms

Regional Building Permits, published by swidrdc.org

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
  "action": "government.usgis_swidrdc_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://swidrdc.org.

