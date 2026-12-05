# Nevada County GIS

Public records and map data published by Nevada County GIS in the United States: County of Nevada Boundary with CDN, RoadClosures public, County of Nevada Boundary.

- **Category:** government
- **Website:** https://services1.arcgis.com/UvqJJ6GFv4u5BZQj/arcgis/rest/services
- **API:** https://services1.arcgis.com/UvqJJ6GFv4u5BZQj/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Nevada County GIS

`government.usgis_nevada_county_services.list` · `GET /services` · passed 3/3 live tests, ~192 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nevada_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RoadClosures public (Nevada County GIS)

`government.usgis_nevada_county_top2.get` · `GET /services/RoadClosures_23fef3a615e24a4f8f1e7e4f3058f651_public/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

A public feature layer view used to share current and planned road blocks, road closures with location affected, and detour routes.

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
  "action": "government.usgis_nevada_county_top2.get",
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

- `/services/County_of_Nevada_Boundary_with_CDN/FeatureServer/0/query`: failed live test: site returned an error
- `/services/county_boundary/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

