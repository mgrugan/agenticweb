# Bannock County GIS Department

Public records and map data published by Bannock County GIS Department in the United States: parcels, Roads, Snow Trails.

- **Category:** government
- **Website:** https://services6.arcgis.com/jEWFLsriO24ArCMH/arcgis/rest/services
- **API:** https://services6.arcgis.com/jEWFLsriO24ArCMH/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Bannock County GIS Department

`government.usgis_bannock_county_services.list` · `GET /services` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bannock_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Snow Trails (Bannock County GIS Department)

`government.usgis_bannock_county_top3.get` · `GET /services/Snow_Trails/FeatureServer/0/query` · passed 3/3 live tests, ~93 ms

Snow trails located in and around Bannock County, Idaho.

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
  "action": "government.usgis_bannock_county_top3.get",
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

- `/services/parcels/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Roads/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

