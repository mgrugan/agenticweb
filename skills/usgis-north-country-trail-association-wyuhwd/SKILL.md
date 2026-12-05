# North Country Trail Association

Public records and map data published by North Country Trail Association in the United States: CDTC Waypoints, NewMexico StateLands LayerPackage, North Country NST Shapefile.

- **Category:** government
- **Website:** https://services8.arcgis.com/WyuHwdftppQLa5KO/arcgis/rest/services
- **API:** https://services8.arcgis.com/WyuHwdftppQLa5KO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by North Country Trail Association

`government.usgis_north_country_services.list` · `GET /services` · passed 3/3 live tests, ~259 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_north_country_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CDTC Waypoints (North Country Trail Association)

`government.usgis_north_country_top1.get` · `GET /services/CDTC_Waypoints/FeatureServer/1/query` · passed 3/3 live tests, ~91 ms

Waypoints taken from MapBox interactive map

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
  "action": "government.usgis_north_country_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NewMexico StateLands LayerPackage (North Country Trail Association)

`government.usgis_north_country_top2.get` · `GET /services/NewMexico_StateLands_LayerPackage/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

Layers for NM State Lands Interactive Map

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
  "action": "government.usgis_north_country_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by North Country Trail Association

`government.usgis_north_country_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CDTC_Waypoints"` |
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
  "action": "government.usgis_north_country_rows.get",
  "inputs": {
    "service": "CDTC_Waypoints",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

## Not used

- `/services/North_Country_NST_Shapefile/FeatureServer/0/query`: failed live test: site returned an error

