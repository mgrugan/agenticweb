# Ocean County GIS

Public records and map data published by Ocean County GIS in the United States: ElectionGeography public, Engineering Project Listing Map Active FL1, Pinelands 1960 WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/6wQDrmShAknsVQfn/arcgis/rest/services
- **API:** https://services1.arcgis.com/6wQDrmShAknsVQfn/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### ElectionGeography public (Ocean County GIS)

`government.usgis_ocean_county_g_top1.get` · `GET /services/ElectionGeography_public_f3257c21ec4440cbbc14b90aeb62375b/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

A public feature layer view used by election staff to share information about election geography with the public.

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
  "action": "government.usgis_ocean_county_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Engineering Project Listing Map Active FL1 (Ocean County GIS)

`government.usgis_ocean_county_g_top2.get` · `GET /services/Engineering_Project_Listing_Map_Test_WFL1/FeatureServer/11/query` · passed 3/3 live tests, ~125 ms

A map service that serves the supporting data to the Ocean County Captial Projects Dashboard.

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
  "action": "government.usgis_ocean_county_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Pinelands 1960 WFL1 (Ocean County GIS)

`government.usgis_ocean_county_g_top3.get` · `GET /services/Pinelands_1960_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~87 ms

A digitized version of Herman H. Smith Associates proposal for the creation of a jetport and a new city in the New Jersey Pinelands in 1960.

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
  "action": "government.usgis_ocean_county_g_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Ocean County GIS

`government.usgis_ocean_county_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ElectionGeography_public_f3257c21ec4440cbbc14b90aeb62375b"` |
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
  "action": "government.usgis_ocean_county_g_rows.get",
  "inputs": {
    "service": "ElectionGeography_public_f3257c21ec4440cbbc14b90aeb62375b",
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

## Not used

- `/services`: failed live test: unstable response shape

