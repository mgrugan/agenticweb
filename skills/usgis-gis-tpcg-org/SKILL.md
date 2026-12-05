# gis.tpcg.org

Public records and map data published by gis.tpcg.org in the United States: Wards, House of Reps 2022, Zoning.

- **Category:** government
- **Website:** https://gis.tpcg.org/server/rest/services
- **API:** https://gis.tpcg.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.tpcg.org

`government.usgis_gis_tpcg_services.list` · `GET /services` · passed 3/3 live tests, ~734 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_tpcg_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Wards (gis.tpcg.org)

`government.usgis_gis_tpcg_top1.get` · `GET /services/General/Wards/FeatureServer/0/query` · passed 3/3 live tests, ~613 ms

Shows Terrebonne Parish Wards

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
  "action": "government.usgis_gis_tpcg_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### House of Reps 2022 (gis.tpcg.org)

`government.usgis_gis_tpcg_top2.get` · `GET /services/General/House_of_Reps_2022/FeatureServer/0/query` · passed 3/3 live tests, ~290 ms

House of Representatives for Terrebonne Parish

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
  "action": "government.usgis_gis_tpcg_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning (gis.tpcg.org)

`government.usgis_gis_tpcg_top3.get` · `GET /services/General/Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~477 ms

Shows Zoning in Terrebonne Parish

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
  "action": "government.usgis_gis_tpcg_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.tpcg.org.

