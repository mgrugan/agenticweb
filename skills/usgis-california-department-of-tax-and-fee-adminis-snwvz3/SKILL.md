# California Department of Tax and Fee Administration

Public records and map data published by California Department of Tax and Fee Administration in the United States: BOE Districts 2015, California Sales and Use Tax Rates, City and County Boundary Line Changes.

- **Category:** government
- **Website:** https://services6.arcgis.com/snwvZ3EmaoXJiugR/arcgis/rest/services
- **API:** https://services6.arcgis.com/snwvZ3EmaoXJiugR/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California Department of Tax and Fee …

`government.usgis_california_dep_services.list` · `GET /services` · passed 3/3 live tests, ~135 ms

List the map data services published by California Department of Tax and Fee Administration

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_california_dep_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### BOE Districts 2015 (California Department of Tax and Fee Administration)

`government.usgis_california_dep_top1.get` · `GET /services/BOE_Districts_2015/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

Board of Equalization Districts in effect 2015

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
  "action": "government.usgis_california_dep_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### California Sales and Use Tax Rates (California Department of Tax and Fee Admi…

`government.usgis_california_dep_top2.get` · `GET /services/California_Sales_and_Use_Tax_Rates/FeatureServer/0/query` · passed 3/3 live tests, ~59 ms

CDTFA sales and use tax rates by jurisdiction effective October 1, 2026, and July1, 2026. Published on September 23, 2026.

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
  "action": "government.usgis_california_dep_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City and County Boundary Line Changes (California Department of Tax and Fee A…

`government.usgis_california_dep_top3.get` · `GET /services/City_and_County_Boundary_Line_Changes/FeatureServer/0/query` · passed 3/3 live tests, ~62 ms

This map contains city and county boundary lines for the purpose of determining sales and use tax jurisdictions. The boundaries are updated after a change to a city or county boundary is filed with and acknowledged by the California State Board of Equalization per Government Code 54900. Updates to t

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
  "action": "government.usgis_california_dep_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California Department of Tax and Fe…

`government.usgis_california_dep_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

Get rows from any data layer published by California Department of Tax and Fee Administration

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"BOE_Districts_2015"` |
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
  "action": "government.usgis_california_dep_rows.get",
  "inputs": {
    "service": "BOE_Districts_2015",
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

