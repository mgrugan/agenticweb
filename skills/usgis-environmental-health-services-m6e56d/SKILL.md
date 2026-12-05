# Environmental Health Services

Public records and map data published by Environmental Health Services in the United States: BEACH SIGNS, Watersheds.

- **Category:** government
- **Website:** https://services6.arcgis.com/M6e56DqzbdJf20YO/arcgis/rest/services
- **API:** https://services6.arcgis.com/M6e56DqzbdJf20YO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Environmental Health Services

`government.usgis_environmental_services.list` · `GET /services` · passed 3/3 live tests, ~151 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_environmental_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Watersheds (Environmental Health Services)

`government.usgis_environmental_top2.get` · `GET /services/Watershed_Test/FeatureServer/0/query` · passed 3/3 live tests, ~131 ms

Watershed layers from the 2018 IRWM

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
  "action": "government.usgis_environmental_top2.get",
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

- `/services/BEACH_SIGNS/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

