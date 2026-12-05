# Economic Development Planning & Conservation

Public records and map data published by Economic Development Planning & Conservation in the United States: Albany County Municipalities, Albany County Tax Parcels 2026, NWI Wetlands.

- **Category:** government
- **Website:** https://services6.arcgis.com/mBzcjj7yrA6fBe9F/arcgis/rest/services
- **API:** https://services6.arcgis.com/mBzcjj7yrA6fBe9F/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Albany County Municipalities (Economic Development Planning & Conservation)

`government.usgis_economic_devel_top1.get` · `GET /services/Albany_County_Municipalities/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

Municipality boundaries for Albany County, NY.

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
  "action": "government.usgis_economic_devel_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Albany County Tax Parcels 2026 (Economic Development Planning & Conservation)

`government.usgis_economic_devel_top2.get` · `GET /services/Albany_County_Parcels_2024/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

2026 Annual update of the Albany County tax parcel boundaries for Albany County, New York.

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
  "action": "government.usgis_economic_devel_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NWI Wetlands (Economic Development Planning & Conservation)

`government.usgis_economic_devel_top3.get` · `GET /services/NWI_Wetlands_AC_2023/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

National Wetlands Inventory for Albany County.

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
  "action": "government.usgis_economic_devel_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Economic Development Planning & Con…

`government.usgis_economic_devel_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

Get rows from any data layer published by Economic Development Planning & Conservation

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Albany_County_Municipalities"` |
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
  "action": "government.usgis_economic_devel_rows.get",
  "inputs": {
    "service": "Albany_County_Municipalities",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services`: failed live test: unstable response shape

