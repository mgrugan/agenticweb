# Metro Data Resource Center drc@oregonmetro.gov

Public records and map data published by Metro Data Resource Center drc@oregonmetro.gov in the United States: ORCA Sites, Arts & Culture Grants w/ ZIP Code Demographics - Indicators, Metro District Boundary.

- **Category:** government
- **Website:** https://services2.arcgis.com/McQ0OlIABe29rJJy/arcgis/rest/services
- **API:** https://services2.arcgis.com/McQ0OlIABe29rJJy/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Metro Data Resource Center drc@oregon…

`government.usgis_metro_data_res_services.list` · `GET /services` · passed 3/3 live tests, ~2251 ms

List the map data services published by Metro Data Resource Center drc@oregonmetro.gov

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_metro_data_res_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ORCA Sites (Metro Data Resource Center drc@oregonmetro.gov)

`government.usgis_metro_data_res_top1.get` · `GET /services/ORCA_Sites/FeatureServer/4/query` · passed 3/3 live tests, ~60 ms

ORCA Sites, published by Metro Data Resource Center drc@oregonmetro.gov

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
  "action": "government.usgis_metro_data_res_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Metro District Boundary (Metro Data Resource Center drc@oregonmetro.gov)

`government.usgis_metro_data_res_top3.get` · `GET /services/Metro_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~60 ms

Metro District Boundary, published by Metro Data Resource Center drc@oregonmetro.gov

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
  "action": "government.usgis_metro_data_res_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Metro Data Resource Center drc@oreg…

`government.usgis_metro_data_res_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

Get rows from any data layer published by Metro Data Resource Center drc@oregonmetro.gov

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ORCA_Sites"` |
| `layer` | yes | integer | `4` |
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
  "action": "government.usgis_metro_data_res_rows.get",
  "inputs": {
    "service": "ORCA_Sites",
    "layer": 4,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/ZipCodesWArtData/FeatureServer/0/query`: failed live test: site returned an error

