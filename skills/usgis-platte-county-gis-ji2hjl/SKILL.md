# Platte County GIS

Public records and map data published by Platte County GIS in the United States: Platte City MO Administration view, PlatteCity WindmillCreek Contours view, Parcels - MO - Platte County.

- **Category:** government
- **Website:** https://services2.arcgis.com/ji2hJlB9RmHn0um4/arcgis/rest/services
- **API:** https://services2.arcgis.com/ji2hJlB9RmHn0um4/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Platte County GIS

`government.usgis_platte_county_services.list` · `GET /services` · passed 3/3 live tests, ~277 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_platte_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Platte City MO Administration view (Platte County GIS)

`government.usgis_platte_county_top1.get` · `GET /services/Platte_City_MO_Administration_view/FeatureServer/3/query` · passed 3/3 live tests, ~118 ms

Platte City MO Administration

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
  "action": "government.usgis_platte_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PlatteCity WindmillCreek Contours view (Platte County GIS)

`government.usgis_platte_county_top2.get` · `GET /services/PlatteCity_WindmillCreek_Contours_view/FeatureServer/0/query` · passed 3/3 live tests, ~153 ms

Platte City, MO Windmill Creek Contours (1 ft Contour Intervals) Acquired November 2022 via GBA/Alynix Drone Ortho Data extraction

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
  "action": "government.usgis_platte_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels - MO - Platte County (Platte County GIS)

`government.usgis_platte_county_top3.get` · `GET /services/Platte_City_MO_Property_view/FeatureServer/2/query` · passed 3/3 live tests, ~130 ms

Parcels - MO - Platte County, published by Platte County GIS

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
  "action": "government.usgis_platte_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Platte County GIS

`government.usgis_platte_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~115 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Platte_City_MO_Administration_view"` |
| `layer` | yes | integer | `3` |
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
  "action": "government.usgis_platte_county_rows.get",
  "inputs": {
    "service": "Platte_City_MO_Administration_view",
    "layer": 3,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

