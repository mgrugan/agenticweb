# Maryland Department of Planning Parcel Data and Mapping Unit

Public records and map data published by Maryland Department of Planning Parcel Data and Mapping Unit in the United States: Bus Routes and Stops, BusRoutes, TOC Building Permits Active.

- **Category:** government
- **Website:** https://services1.arcgis.com/jjVcwHv9AQEq3DH3/arcgis/rest/services
- **API:** https://services1.arcgis.com/jjVcwHv9AQEq3DH3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Maryland Department of Planning Parce…

`government.usgis_maryland_depar_services.list` · `GET /services` · passed 3/3 live tests, ~96 ms

List the map data services published by Maryland Department of Planning Parcel Data and Mapping Unit

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maryland_depar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TOC Building Permits Active (Maryland Department of Planning Parcel Data and …

`government.usgis_maryland_depar_top3.get` · `GET /services/TOC_Building_Permits_Active/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

Town of Ocean City's active building permits.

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
  "action": "government.usgis_maryland_depar_top3.get",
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

- `/services/Bus_Stops/FeatureServer/0/query`: failed live test: site returned an error
- `/services/BusRoutes/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

