# FEMA

Public records and map data published by FEMA in the United States: National Risk Index Census Tracts, National Risk Index Counties, State Boundary - Michigan.

- **Category:** government
- **Website:** https://services.arcgis.com/XG15cJAlne2vxtgt/arcgis/rest/services
- **API:** https://services.arcgis.com/XG15cJAlne2vxtgt/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by FEMA

`government.usgis_fema_xg15cj_services.list` · `GET /services` · passed 3/3 live tests, ~6476 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_fema_xg15cj_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### National Risk Index Census Tracts (FEMA)

`government.usgis_fema_xg15cj_top1.get` · `GET /services/National_Risk_Index_Census_Tracts/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

The National Risk Index Census Tracts feature layer contains Census tract-level data for the Risk Index, Expected Annual Loss, Social Vulnerability, and Community Resilience. The National Risk Index data helps to illustrate the communities most at risk for 18 natural hazards across the United States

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
  "action": "government.usgis_fema_xg15cj_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### National Risk Index Counties (FEMA)

`government.usgis_fema_xg15cj_top2.get` · `GET /services/National_Risk_Index_Counties/FeatureServer/0/query` · passed 3/3 live tests, ~127 ms

The National Risk Index Counties feature layer contains county-level data for the Risk Index, Expected Annual Loss, Social Vulnerability, and Community Resilience. The National Risk Index data helps to illustrate the communities most at risk for 18 natural hazards across the United States and territ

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
  "action": "government.usgis_fema_xg15cj_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by FEMA

`government.usgis_fema_xg15cj_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~103 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"National_Risk_Index_Census_Tracts"` |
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
  "action": "government.usgis_fema_xg15cj_rows.get",
  "inputs": {
    "service": "National_Risk_Index_Census_Tracts",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/R5_States_Michigan/FeatureServer/0/query`: failed live test: site returned an error

