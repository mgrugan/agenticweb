# Tampa Hillsborough Expressway Authority (THEA)

Public records and map data published by Tampa Hillsborough Expressway Authority (THEA) in the United States: THEA Road Centerline Network, Tampa Building Footprints Neighborhood Project Area, Road Closures & Construction Alerts View.

- **Category:** government
- **Website:** https://services1.arcgis.com/QwgqyHaxxxHOkCzM/arcgis/rest/services
- **API:** https://services1.arcgis.com/QwgqyHaxxxHOkCzM/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Tampa Hillsborough Expressway Authori…

`government.usgis_tampa_hillsbor_services.list` · `GET /services` · passed 3/3 live tests, ~156 ms

List the map data services published by Tampa Hillsborough Expressway Authority (THEA)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_tampa_hillsbor_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tampa Building Footprints Neighborhood Project Area (Tampa Hillsborough Expre…

`government.usgis_tampa_hillsbor_top2.get` · `GET /services/TampaBuildingFootprints_NeighborhoodProjectArea/FeatureServer/0/query` · passed 3/3 live tests, ~71 ms

Building footprint polygons for a Tampa neighborhood project area with address, parcel, and structure attributes for local mapping and analysis.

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
  "action": "government.usgis_tampa_hillsbor_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Road Closures & Construction Alerts View (Tampa Hillsborough Expressway Autho…

`government.usgis_tampa_hillsbor_top3.get` · `GET /services/THEA_Road_Closures_view/FeatureServer/0/query` · passed 3/3 live tests, ~52 ms

Hosted feature layer view containing active road closures, lane impacts, and construction alerts occurring near THEA transportation facilities and project corridors. Data is sourced from One.Network and filtered to support transportation planning, project coordination, and public information efforts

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
  "action": "government.usgis_tampa_hillsbor_top3.get",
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

- `/services/Centerline_LRS_view/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

