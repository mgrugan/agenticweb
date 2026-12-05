# City of Mukilteo GIS

Public records and map data published by City of Mukilteo GIS in the United States: Mukilteo Parcel Boundaries, Japanese Gulch Trails and Amenities, Mukilteo Area Parcel Boundaries.

- **Category:** government
- **Website:** https://services2.arcgis.com/csauTsCJzwR6Erxa/arcgis/rest/services
- **API:** https://services2.arcgis.com/csauTsCJzwR6Erxa/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Mukilteo GIS

`government.usgis_city_of_mukilt_services.list` · `GET /services` · passed 3/3 live tests, ~563 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_mukilt_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Mukilteo Parcel Boundaries (City of Mukilteo GIS)

`government.usgis_city_of_mukilt_top1.get` · `GET /services/Mukilteo_Parcel_Boundaries/FeatureServer/1/query` · passed 3/3 live tests, ~140 ms

A hosted feature service showing the parcel boundaries within the City of Mukilteo.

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
  "action": "government.usgis_city_of_mukilt_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Japanese Gulch Trails and Amenities (City of Mukilteo GIS)

`government.usgis_city_of_mukilt_top2.get` · `GET /services/Japanese_Gulch_Trails_and_Amenities/FeatureServer/0/query` · passed 3/3 live tests, ~149 ms

A feature service to enable popup content on the Japanese Gulch Trails web application.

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
  "action": "government.usgis_city_of_mukilt_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mukilteo Area Parcel Boundaries (City of Mukilteo GIS)

`government.usgis_city_of_mukilt_top3.get` · `GET /services/Mukilteo_Area_Parcel_Boundaries/FeatureServer/2/query` · passed 3/3 live tests, ~116 ms

Parcels boundaries in the area surrounding the City of Mukilteo. Used as general reference data for the City of Mukilteo's web maps.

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
  "action": "government.usgis_city_of_mukilt_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Mukilteo GIS

`government.usgis_city_of_mukilt_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~52 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Mukilteo_Parcel_Boundaries"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_city_of_mukilt_rows.get",
  "inputs": {
    "service": "Mukilteo_Parcel_Boundaries",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

