# City of Pullman GIS

Public records and map data published by City of Pullman GIS in the United States: Parcel Fabric Public View, Pullman 2023 Contours.

- **Category:** government
- **Website:** https://services7.arcgis.com/Tg1NKl9jSAarBGJc/arcgis/rest/services
- **API:** https://services7.arcgis.com/Tg1NKl9jSAarBGJc/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Pullman GIS

`government.usgis_city_of_pullma_services.list` · `GET /services` · passed 3/3 live tests, ~182 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_pullma_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcel Fabric Public View (City of Pullman GIS)

`government.usgis_city_of_pullma_top1.get` · `GET /services/ParcelFabricPublicView/FeatureServer/17/query` · passed 3/3 live tests, ~111 ms

This map/feature service shows the components of the parcel fabric; easements, rights-of-way, tax parcels, subdivisions, planning zones, council wards, annexations, city limits and PLSS sections.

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
  "action": "government.usgis_city_of_pullma_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Pullman 2023 Contours (City of Pullman GIS)

`government.usgis_city_of_pullma_top2.get` · `GET /services/Pullman_2023_Contours/FeatureServer/21/query` · passed 3/3 live tests, ~116 ms

This dataset was created as a geospatial visualization and planning tool for Pullman, Washington.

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
  "action": "government.usgis_city_of_pullma_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Pullman GIS

`government.usgis_city_of_pullma_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ParcelFabricPublicView"` |
| `layer` | yes | integer | `17` |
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
  "action": "government.usgis_city_of_pullma_rows.get",
  "inputs": {
    "service": "ParcelFabricPublicView",
    "layer": 17,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

