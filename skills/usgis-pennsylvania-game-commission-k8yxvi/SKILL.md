# Pennsylvania Game Commission

Public records and map data published by Pennsylvania Game Commission in the United States: RoadsOpenedSeasonally View Only, DMAP Units, PA Civic Boundaries.

- **Category:** government
- **Website:** https://services1.arcgis.com/k8yxvICm95iIFicb/arcgis/rest/services
- **API:** https://services1.arcgis.com/k8yxvICm95iIFicb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pennsylvania Game Commission

`government.usgis_pennsylvania_g_services.list` · `GET /services` · passed 3/3 live tests, ~135 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pennsylvania_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DMAP Units (Pennsylvania Game Commission)

`government.usgis_pennsylvania_g_top2.get` · `GET /services/DMAP_Units/FeatureServer/300/query` · passed 3/3 live tests, ~111 ms

Pennsylvania Game Commission Deer Management Assistance Program (DMAP) Units, including all DMAP types: Forest Regeneration and CWD.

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
  "action": "government.usgis_pennsylvania_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PA Civic Boundaries (Pennsylvania Game Commission)

`government.usgis_pennsylvania_g_top3.get` · `GET /services/PA_Civic_Boundaries/FeatureServer/300/query` · passed 3/3 live tests, ~71 ms

PA Civic Boundaries. This service is based on the state, county, and municipality boundaries maintained by PennDOT. Fields and indexes have been added to enhance the usability.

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
  "action": "government.usgis_pennsylvania_g_top3.get",
  "inputs": {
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

- `/services/RoadsOpenedSeasonally_View_Only/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

