# The U.S. Geological Survey (USGS).

Public records and map data published by The U.S. Geological Survey (USGS). in the United States: Aroostook Renewable Gateway Resource Map WFL1, Maine Towns, Kane County pipeline holdings.

- **Category:** government
- **Website:** https://services1.arcgis.com/0EOqWPtpCmgQr2ay/arcgis/rest/services
- **API:** https://services1.arcgis.com/0EOqWPtpCmgQr2ay/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Aroostook Renewable Gateway Resource Map WFL1 (The U.S. Geological Survey (US…

`government.usgis_the_u_s_geolog_top1.get` · `GET /services/Aroostook_Renewable_Gateway_Resource_Map_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~111 ms

Aroostook Renewable Gateway Resource Map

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
  "action": "government.usgis_the_u_s_geolog_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Maine Towns (The U.S. Geological Survey (USGS).)

`government.usgis_the_u_s_geolog_top2.get` · `GET /services/Maine_Towns/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

Maine Towns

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
  "action": "government.usgis_the_u_s_geolog_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Kane County pipeline holdings (The U.S. Geological Survey (USGS).)

`government.usgis_the_u_s_geolog_top3.get` · `GET /services/Kane_County_pipeline_holdings/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

LPP and Kane County + Noel Holdings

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
  "action": "government.usgis_the_u_s_geolog_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by The U.S. Geological Survey (USGS)

`government.usgis_the_u_s_geolog_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~83 ms

Get rows from any data layer published by The U.S. Geological Survey (USGS).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Aroostook_Renewable_Gateway_Resource_Map_WFL1"` |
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
  "action": "government.usgis_the_u_s_geolog_rows.get",
  "inputs": {
    "service": "Aroostook_Renewable_Gateway_Resource_Map_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services`: failed live test: unstable response shape

