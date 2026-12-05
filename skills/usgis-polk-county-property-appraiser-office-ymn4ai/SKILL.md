# Polk County Property Appraiser Office.

Public records and map data published by Polk County Property Appraiser Office. in the United States: Map Land Use and Zoning FLU 2030, City Boundaries.

- **Category:** government
- **Website:** https://services1.arcgis.com/YMN4aIYxPejzDjo2/arcgis/rest/services
- **API:** https://services1.arcgis.com/YMN4aIYxPejzDjo2/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Polk County Property Appraiser Office

`government.usgis_polk_county_pr_services.list` · `GET /services` · passed 3/3 live tests, ~125 ms

List the map data services published by Polk County Property Appraiser Office.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_polk_county_pr_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Map Land Use and Zoning FLU 2030 (Polk County Property Appraiser Office.)

`government.usgis_polk_county_pr_top1.get` · `GET /services/Map_Land_Use_and_Zoning___FLU_2030/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

Map Land Use and Zoning _ FLU 2030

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
  "action": "government.usgis_polk_county_pr_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Boundaries (Polk County Property Appraiser Office.)

`government.usgis_polk_county_pr_top2.get` · `GET /services/City_Boundaries_AGOL/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

This layer provides the name, location, and extent of municipal boundaries within Polk County, FL. City_Boundaries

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
  "action": "government.usgis_polk_county_pr_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Polk County Property Appraiser Office

`government.usgis_polk_county_pr_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~77 ms

Get rows from any data layer published by Polk County Property Appraiser Office.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Map_Land_Use_and_Zoning___FLU_2030"` |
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
  "action": "government.usgis_polk_county_pr_rows.get",
  "inputs": {
    "service": "Map_Land_Use_and_Zoning___FLU_2030",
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

