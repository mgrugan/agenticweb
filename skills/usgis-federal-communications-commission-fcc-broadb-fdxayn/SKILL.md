# Federal Communications Commission (FCC) Broadband Funding Map

Public records and map data published by Federal Communications Commission (FCC) Broadband Funding Map in the United States: Counties, Tribal Land, US Congressional Districts 2022.

- **Category:** government
- **Website:** https://services7.arcgis.com/fdxAYNZ9OCyQZXdN/arcgis/rest/services
- **API:** https://services7.arcgis.com/fdxAYNZ9OCyQZXdN/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Federal Communications Commission (FC…

`government.usgis_federal_commun_services.list` · `GET /services` · passed 3/3 live tests, ~589 ms

List the map data services published by Federal Communications Commission (FCC) Broadband Funding Map

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_federal_commun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Counties (Federal Communications Commission (FCC) Broadband Funding Map)

`government.usgis_federal_commun_top1.get` · `GET /services/Counties/FeatureServer/1/query` · passed 3/3 live tests, ~115 ms

This layer displays New Mexico County boundaries using 2018 U.S. Census Bureau TIGER/Line data.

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

### Tribal Land (Federal Communications Commission (FCC) Broadband Funding Map)

`government.usgis_federal_commun_top2.get` · `GET /services/Tribal_Land/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

This layer displays tribal lands using 2025 U.S. Census Bureau TIGER/Line data, adapted for mapping and analysis use. Additional attributes from the Indian Affairs Department were added in January 2026.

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

### US Congressional Districts 2022 (Federal Communications Commission (FCC) Broa…

`government.usgis_federal_commun_top3.get` · `GET /services/US_Congressional_Districts_2022/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Define the districts to be used for the 2022 through 2030 election cycles.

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

`government.usgis_federal_commun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

Get rows from any data layer published by Federal Communications Commission (FCC) Broadband Funding Map

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Counties"` |
| `layer` | yes | integer | `1` |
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
    "service": "Counties",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

