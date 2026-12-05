# City Of Kawartha Lakes

Public records and map data published by City Of Kawartha Lakes in the United States: CKLOP Schedule A AppID 0000, CKLOP Schedule B AppID 0000, Lindsay Secondary Plan F1 Land Use AppID 0000.

- **Category:** government
- **Website:** https://services3.arcgis.com/RQBDTPtsbT0jebs7/arcgis/rest/services
- **API:** https://services3.arcgis.com/RQBDTPtsbT0jebs7/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City Of Kawartha Lakes

`government.usgis_city_of_kawart_services.list` · `GET /services` · passed 3/3 live tests, ~276 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_kawart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CKLOP Schedule A AppID 0000 (City Of Kawartha Lakes)

`government.usgis_city_of_kawart_top1.get` · `GET /services/CKLOP_Schedule_A_AGOL/FeatureServer/0/query` · passed 3/3 live tests, ~212 ms

Feature Dataset 'PLOPCKL_SchedA' showing data for CKL Official Plan Schedule A. Reviewed and Published April 2024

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
  "action": "government.usgis_city_of_kawart_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CKLOP Schedule B AppID 0000 (City Of Kawartha Lakes)

`government.usgis_city_of_kawart_top2.get` · `GET /services/CKLOP_Schedule_B_AGOL/FeatureServer/0/query` · passed 3/3 live tests, ~200 ms

Feature Dataset 'PLOPCKL_SchedB_Natural_Heritage' showing data for CKL Official Plan Schedule B for Natural Heritage. Reviewed and Published April 2024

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
  "action": "government.usgis_city_of_kawart_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Lindsay Secondary Plan F1 Land Use AppID 0000 (City Of Kawartha Lakes)

`government.usgis_city_of_kawart_top3.get` · `GET /services/Lindsay_Secondary_Plan_F1_Land_Use_AGOL/FeatureServer/0/query` · passed 3/3 live tests, ~202 ms

Feature Dataset ‘PLSPLINDSAY_SchedF1_Landuse’ showing data for CKL Secondary Plan Schedule F1. Reviewed and Published April 2024.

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
  "action": "government.usgis_city_of_kawart_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City Of Kawartha Lakes

`government.usgis_city_of_kawart_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~248 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CKLOP_Schedule_A_AGOL"` |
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
  "action": "government.usgis_city_of_kawart_rows.get",
  "inputs": {
    "service": "CKLOP_Schedule_A_AGOL",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

