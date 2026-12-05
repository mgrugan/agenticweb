# Town of Ajax I.T. Services

Public records and map data published by Town of Ajax I.T. Services in the United States: Ward Address, Census 2021.

- **Category:** government
- **Website:** https://services.arcgis.com/JVGQYTTiP6CrfEsw/arcgis/rest/services
- **API:** https://services.arcgis.com/JVGQYTTiP6CrfEsw/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Ajax I.T. Services

`government.usgis_town_of_ajax_i_services.list` · `GET /services` · passed 3/3 live tests, ~513 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_of_ajax_i_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Census 2021 (Town of Ajax I.T. Services)

`government.usgis_town_of_ajax_i_top2.get` · `GET /services/Census_2021/FeatureServer/0/query` · passed 3/3 live tests, ~189 ms

Spatial data from the 2021 Canadian Census of Population for Town of Ajax, originally published by Statistics Canada.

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
  "action": "government.usgis_town_of_ajax_i_top2.get",
  "inputs": {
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

- `/services/Ward_Address/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

