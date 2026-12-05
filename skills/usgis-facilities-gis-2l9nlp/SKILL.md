# Facilities GIS

Public records and map data published by Facilities GIS in the United States: VL UF Map CU Buildings and Links, UF Building Construction view, UF Road Construction view.

- **Category:** government
- **Website:** https://services7.arcgis.com/2L9nlPlkmAzDWOHn/arcgis/rest/services
- **API:** https://services7.arcgis.com/2L9nlPlkmAzDWOHn/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Facilities GIS

`government.usgis_facilities_gis_services.list` · `GET /services` · passed 3/3 live tests, ~588 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_facilities_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### VL UF Map CU Buildings and Links (Facilities GIS)

`government.usgis_facilities_gis_top1.get` · `GET /services/VL_UF_Map_CU_Buildings_and_Links/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

An updated version of the buildings layer includes links to the building floor plan, asset locations, Aim url login per building, Multivista link, and building security coordinators page located on the Clemson Facilities webpage.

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
  "action": "government.usgis_facilities_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Facilities GIS

`government.usgis_facilities_gis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"VL_UF_Map_CU_Buildings_and_Links"` |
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
  "action": "government.usgis_facilities_gis_rows.get",
  "inputs": {
    "service": "VL_UF_Map_CU_Buildings_and_Links",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/UF_Building_Construction_view/FeatureServer/0/query`: failed live test: site returned an error
- `/services/UF_Road_Construction_view/FeatureServer/0/query`: failed live test: site returned an error

