# gis.dentoncounty.gov

Public records and map data published by gis.dentoncounty.gov in the United States: Roads, 911 Addresses, 2022 Texas House of Representatives.

- **Category:** government
- **Website:** https://gis.dentoncounty.gov/arcgis/rest/services
- **API:** https://gis.dentoncounty.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.dentoncounty.gov

`government.usgis_gis_dentoncoun_services.list` · `GET /services` · passed 3/3 live tests, ~168 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_dentoncoun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 2022 Texas House of Representatives (gis.dentoncounty.gov)

`government.usgis_gis_dentoncoun_top3.get` · `GET /services/PoliticalBoundaries_GC/MapServer/9/query` · passed 3/3 live tests, ~97 ms

Texas House of Representative boundaries for Denton County only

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
  "action": "government.usgis_gis_dentoncoun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.dentoncounty.gov.

## Not used

- `/services/Roads_GC/MapServer/0/query`: failed live test: site returned an error
- `/services/Public_Safety/MapServer/8/query`: failed live test: site returned an error

