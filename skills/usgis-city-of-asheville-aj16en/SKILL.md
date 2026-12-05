# City of Asheville

Public records and map data published by City of Asheville in the United States: Climate Resilience and Risk Data 2018, HOLC Red Lining Asheville, Crimes public.

- **Category:** government
- **Website:** https://services.arcgis.com/aJ16ENn1AaqdFlqx/arcgis/rest/services
- **API:** https://services.arcgis.com/aJ16ENn1AaqdFlqx/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Asheville

`government.usgis_city_of_ashevi_services.list` · `GET /services` · passed 3/3 live tests, ~748 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_ashevi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Climate Resilience and Risk Data 2018 (City of Asheville)

`government.usgis_city_of_ashevi_top1.get` · `GET /services/Climate_Risk/FeatureServer/0/query` · passed 3/3 live tests, ~174 ms

NEMAC Climate Risk Data 2018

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
  "action": "government.usgis_city_of_ashevi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Crimes public (City of Asheville)

`government.usgis_city_of_ashevi_top3.get` · `GET /services/Crimes_public_c4e5a6ee960c4710b634386c8c034aa7/FeatureServer/0/query` · passed 3/3 live tests, ~179 ms

A layer view used to display crimes data in public-facing applications and for open data download.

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
  "action": "government.usgis_city_of_ashevi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Asheville

`government.usgis_city_of_ashevi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~112 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Climate_Risk"` |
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
  "action": "government.usgis_city_of_ashevi_rows.get",
  "inputs": {
    "service": "Climate_Risk",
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

- `/services/HOLC_Red_Lining_Asheville/FeatureServer/0/query`: failed live test: site returned an error

