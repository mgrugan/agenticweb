# nysgeohub.ny.gov

Public records and map data published by nysgeohub.ny.gov in the United States: NYS Civil Boundaries, NYS Tax Parcel Centroid Points.

- **Category:** government
- **Website:** https://nysgeohub.ny.gov/arcgis/rest/services
- **API:** https://nysgeohub.ny.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by nysgeohub.ny.gov

`government.usgis_nysgeohub_ny_services.list` · `GET /services` · passed 3/3 live tests, ~574 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nysgeohub_ny_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NYS Civil Boundaries (nysgeohub.ny.gov)

`government.usgis_nysgeohub_ny_top1.get` · `GET /services/Boundaries/NYS_Civil_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~745 ms

A vector polygon GIS file of boundaries for incorporated places (state, counties, cities, towns, and villages) and Indian Territories in New York State.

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
  "action": "government.usgis_nysgeohub_ny_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NYS Tax Parcel Centroid Points (nysgeohub.ny.gov)

`government.usgis_nysgeohub_ny_top2.get` · `GET /services/Parcels/NYS_Tax_Parcel_Centroid_Points/FeatureServer/0/query` · passed 3/3 live tests, ~131 ms

Tax parcel centroids with a concise set of attributes for all counties in New York State. Spatial Reference of Source Data: Varies by contributing county. Spatial Reference of Map Service: WGS 1984 Web Mercator Auxiliary Sphere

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
  "action": "government.usgis_nysgeohub_ny_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://nysgeohub.ny.gov.

