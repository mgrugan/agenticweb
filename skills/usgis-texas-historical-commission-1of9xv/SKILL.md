# Texas Historical Commission

Public records and map data published by Texas Historical Commission in the United States: District2Streets gdb, District1Streets gdb, Forney Webmap.

- **Category:** government
- **Website:** https://services.arcgis.com/1oF9XVrVYcFTsAKj/arcgis/rest/services
- **API:** https://services.arcgis.com/1oF9XVrVYcFTsAKj/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Texas Historical Commission

`government.usgis_texas_historic_services.list` · `GET /services` · passed 3/3 live tests, ~584 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_texas_historic_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Forney Webmap (Texas Historical Commission)

`government.usgis_texas_historic_top3.get` · `GET /services/Forney_Webmap/FeatureServer/0/query` · passed 3/3 live tests, ~150 ms

Forney TX Test Map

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
  "action": "government.usgis_texas_historic_top3.get",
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

- `/services/District2Streets_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/District1Streets_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

