# NOAA

Public records and map data published by NOAA in the United States: Econdev ALLMAPS, ODFDistrictMapRec, Final One WFL1.

- **Category:** government
- **Website:** https://services5.arcgis.com/W1uyphp8h2tna3qJ/arcgis/rest/services
- **API:** https://services5.arcgis.com/W1uyphp8h2tna3qJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Econdev ALLMAPS (NOAA)

`government.usgis_noaa_w1uyph_top1.get` · `GET /services/Econdev_ALLMAPS/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

all maps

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
  "action": "government.usgis_noaa_w1uyph_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ODFDistrictMapRec (NOAA)

`government.usgis_noaa_w1uyph_top2.get` · `GET /services/ODFDistrictMapRec/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

Recreation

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
  "action": "government.usgis_noaa_w1uyph_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Final One WFL1 (NOAA)

`government.usgis_noaa_w1uyph_top3.get` · `GET /services/Final_One_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~206 ms

Regions required for reference numbers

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
  "action": "government.usgis_noaa_w1uyph_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NOAA

`government.usgis_noaa_w1uyph_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Econdev_ALLMAPS"` |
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
  "action": "government.usgis_noaa_w1uyph_rows.get",
  "inputs": {
    "service": "Econdev_ALLMAPS",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services`: failed live test: response exceeds 1000000 bytes

