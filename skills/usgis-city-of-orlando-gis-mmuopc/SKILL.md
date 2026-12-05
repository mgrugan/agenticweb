# City of Orlando GIS

Public records and map data published by City of Orlando GIS in the United States: Orlando Political Neighborhoods, Central Florida Zip Codes, Orlando Addresses.

- **Category:** government
- **Website:** https://services5.arcgis.com/mMuoPCaIYD4wEgDl/arcgis/rest/services
- **API:** https://services5.arcgis.com/mMuoPCaIYD4wEgDl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Orlando GIS

`government.usgis_city_of_orland_services.list` · `GET /services` · passed 3/3 live tests, ~323 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_orland_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Orlando Political Neighborhoods (City of Orlando GIS)

`government.usgis_city_of_orland_top1.get` · `GET /services/OrlandoPoliticalNeighborhoods/FeatureServer/0/query` · passed 3/3 live tests, ~139 ms

Orlando Neighborhoods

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
  "action": "government.usgis_city_of_orland_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Central Florida Zip Codes (City of Orlando GIS)

`government.usgis_city_of_orland_top2.get` · `GET /services/Central_Florida_Zip_Codes/FeatureServer/0/query` · passed 3/3 live tests, ~232 ms

zip code area polygons based on USPS service routes using parcel boundaries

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
  "action": "government.usgis_city_of_orland_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Orlando Addresses (City of Orlando GIS)

`government.usgis_city_of_orland_top3.get` · `GET /services/Address_Point/FeatureServer/22/query` · passed 3/3 live tests, ~176 ms

Orlando Address Points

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
  "action": "government.usgis_city_of_orland_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Orlando GIS

`government.usgis_city_of_orland_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~52 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"OrlandoPoliticalNeighborhoods"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_city_of_orland_rows.get",
  "inputs": {
    "service": "OrlandoPoliticalNeighborhoods",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

