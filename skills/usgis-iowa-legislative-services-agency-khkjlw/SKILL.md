# Iowa Legislative Services Agency

Public records and map data published by Iowa Legislative Services Agency in the United States: Iowa Legislative Districts, IowaRedistrictingPlan2, LegislativeDistricts2012 2022.

- **Category:** government
- **Website:** https://services2.arcgis.com/KhKjlwEBlPJd6v51/arcgis/rest/services
- **API:** https://services2.arcgis.com/KhKjlwEBlPJd6v51/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Iowa Legislative Services Agency

`government.usgis_iowa_legislati_services.list` · `GET /services` · passed 3/3 live tests, ~357 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_iowa_legislati_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Iowa Legislative Districts (Iowa Legislative Services Agency)

`government.usgis_iowa_legislati_top1.get` · `GET /services/IowaLegislativeDistricts/FeatureServer/0/query` · passed 3/3 live tests, ~661 ms

Legislative Districts for the 91st Iowa General Assembly and 119th US Congress. Updated - 10/21/2026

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
  "action": "government.usgis_iowa_legislati_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### IowaRedistrictingPlan2 (Iowa Legislative Services Agency)

`government.usgis_iowa_legislati_top2.get` · `GET /services/RedistrictingPlan2/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

Iowa Congressional and Legislative Redistricting Plan 2 - Proposed - 10/21/2021 - Enacted 11/4/2021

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
  "action": "government.usgis_iowa_legislati_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LegislativeDistricts2012 2022 (Iowa Legislative Services Agency)

`government.usgis_iowa_legislati_top3.get` · `GET /services/LegislativeDistricts2012_2022/FeatureServer/0/query` · passed 3/3 live tests, ~137 ms

Iowa Legislative Districts and U.S. Congressional Districts, with Legislators from the 89th Iowa General Assembly and the 117th U.S. Congress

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
  "action": "government.usgis_iowa_legislati_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Iowa Legislative Services Agency

`government.usgis_iowa_legislati_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~41 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"IowaLegislativeDistricts"` |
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
  "action": "government.usgis_iowa_legislati_rows.get",
  "inputs": {
    "service": "IowaLegislativeDistricts",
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

