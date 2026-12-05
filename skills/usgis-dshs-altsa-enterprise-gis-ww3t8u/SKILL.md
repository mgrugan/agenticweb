# DSHS ALTSA & Enterprise GIS

Public records and map data published by DSHS ALTSA & Enterprise GIS in the United States: SHE 2.0 Pointer Long Term Care - Nursing Homes, Long Term Care - Residential Care.

- **Category:** government
- **Website:** https://services2.arcgis.com/WW3T8U6q5EkZ9U3n/arcgis/rest/services
- **API:** https://services2.arcgis.com/WW3T8U6q5EkZ9U3n/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by DSHS ALTSA & Enterprise GIS

`government.usgis_dshs_altsa_ent_services.list` · `GET /services` · passed 3/3 live tests, ~268 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dshs_altsa_ent_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SHE 2.0 Pointer Long Term Care - Nursing Homes (DSHS ALTSA & Enterprise GIS)

`government.usgis_dshs_altsa_ent_top1.get` · `GET /services/Long_Term_Care_Nursing_Homes_view/FeatureServer/1/query` · passed 3/3 live tests, ~110 ms

Data updated Jul 04, 2023, 07:55 AM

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
  "action": "government.usgis_dshs_altsa_ent_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Long Term Care - Residential Care (DSHS ALTSA & Enterprise GIS)

`government.usgis_dshs_altsa_ent_top2.get` · `GET /services/Long_Term_Care_Residential_Care_view/FeatureServer/1/query` · passed 3/3 live tests, ~97 ms

Data updated Dec 04, 2026, 10:00 PM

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
  "action": "government.usgis_dshs_altsa_ent_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by DSHS ALTSA & Enterprise GIS

`government.usgis_dshs_altsa_ent_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Long_Term_Care_Nursing_Homes_view"` |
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
  "action": "government.usgis_dshs_altsa_ent_rows.get",
  "inputs": {
    "service": "Long_Term_Care_Nursing_Homes_view",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

