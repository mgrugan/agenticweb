# Puget Sound Regional Council

Public records and map data published by Puget Sound Regional Council in the United States: ET ACS 19, buffer collection, Public Transit Boundary Areas.

- **Category:** government
- **Website:** https://services6.arcgis.com/GWxg6t7KXELn1thE/arcgis/rest/services
- **API:** https://services6.arcgis.com/GWxg6t7KXELn1thE/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Puget Sound Regional Council

`government.usgis_puget_sound_re_services.list` · `GET /services` · passed 3/3 live tests, ~264 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_puget_sound_re_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Buffer collection (Puget Sound Regional Council)

`government.usgis_puget_sound_re_top2.get` · `GET /services/sb5466_se_areas_hov/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

Transit Buffers, stops and routes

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
  "action": "government.usgis_puget_sound_re_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/ET_ACS_19/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Public_Transit_Boundary_Areas/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

