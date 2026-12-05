# Friends of Tall Pines State Preserve

Public records and map data published by Friends of Tall Pines State Preserve in the United States: Perimeter Trail, Parking Areas, TrailMarkers.

- **Category:** government
- **Website:** https://services8.arcgis.com/kbTSYfy3PGH15XDc/arcgis/rest/services
- **API:** https://services8.arcgis.com/kbTSYfy3PGH15XDc/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Friends of Tall Pines State Preserve

`government.usgis_friends_of_tal_services.list` · `GET /services` · passed 3/3 live tests, ~118 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_friends_of_tal_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TrailMarkers (Friends of Tall Pines State Preserve)

`government.usgis_friends_of_tal_top3.get` · `GET /services/TrailMarkers/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

Trails currrntly marked with a color code.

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
  "action": "government.usgis_friends_of_tal_top3.get",
  "inputs": {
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

- `/services/Perimeter_Trail_Single/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Parking_Lots/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

