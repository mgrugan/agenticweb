# Yavapai County GIS Department

Public records and map data published by Yavapai County GIS Department in the United States: Subdivisions in Yavapai County, Changes Since Last Firm Yavapai Flood Zones, Parcels in Yavapai County.

- **Category:** government
- **Website:** https://services1.arcgis.com/BajuNXbtZNiBKFkx/arcgis/rest/services
- **API:** https://services1.arcgis.com/BajuNXbtZNiBKFkx/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Subdivisions in Yavapai County (Yavapai County GIS Department)

`government.usgis_yavapai_county_top1.get` · `GET /services/Subdivisions/FeatureServer/1/query` · passed 3/3 live tests, ~399 ms

This layer is a dissolve of parcel by each phase or unit for each legal subdivision. A subdivision is the act of dividing a single parcel of land into multiple smaller, distinct lots or tracts. Scale Range out beyond map scale is 1:1,000,000. No definition query. Subdivision outlines were created fo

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
  "action": "government.usgis_yavapai_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Changes Since Last Firm Yavapai Flood Zones (Yavapai County GIS Department)

`government.usgis_yavapai_county_top2.get` · `GET /services/Changes_Since_Last_Firm_Yavapai_Flood_Zones/FeatureServer/0/query` · passed 3/3 live tests, ~271 ms

Physical Map Revision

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
  "action": "government.usgis_yavapai_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels in Yavapai County (Yavapai County GIS Department)

`government.usgis_yavapai_county_top3.get` · `GET /services/Parcels_in_Yavapai_County/FeatureServer/0/query` · passed 3/3 live tests, ~218 ms

Parcel polygons were created for Yavapai County, Arizona. Map Service use for publishing for Open Data. This data is an ArcGIS Online Hosted Feature Layer in State Plane Arizona Central 0202 International Feet (WKID 2223). The data covers the entire Yavapai County region in Arizona to serve as base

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
  "action": "government.usgis_yavapai_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Yavapai County GIS Department

`government.usgis_yavapai_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~85 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Subdivisions"` |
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
  "action": "government.usgis_yavapai_county_rows.get",
  "inputs": {
    "service": "Subdivisions",
    "layer": 1,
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

- `/services`: failed live test: unstable response shape

