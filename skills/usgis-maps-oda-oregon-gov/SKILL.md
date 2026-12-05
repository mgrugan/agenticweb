# ODA GIS Team

Public records and map data published by ODA GIS Team in the United States: ODA Soil and Water Conservation District Zones, ODA Soil and Water Conservation Commission.

- **Category:** government
- **Website:** https://maps.oda.oregon.gov/arcgis/rest/services
- **API:** https://maps.oda.oregon.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ODA GIS Team

`government.usgis_maps_oda_orego_services.list` · `GET /services` · passed 3/3 live tests, ~68 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_oda_orego_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ODA Soil and Water Conservation District Zones (ODA GIS Team)

`government.usgis_maps_oda_orego_top1.get` · `GET /services/Framework/ODA_AdminBounds_SoilWaterConservationDistrict_Zones/MapServer/0/query` · passed 3/3 live tests, ~88 ms

This theme depicts of the legal jurisdiction of the subzones within each of Oregon's Soil and Water Conservation Districts.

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
  "action": "government.usgis_maps_oda_orego_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ODA Soil and Water Conservation Commission (ODA GIS Team)

`government.usgis_maps_oda_orego_top2.get` · `GET /services/Framework/ODA_Soil_Water_Conservation_Commission/MapServer/0/query` · passed 3/3 live tests, ~439 ms

Oregon Department of Agriculture Soil and Water Conservation Commissions boundaries.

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
  "action": "government.usgis_maps_oda_orego_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.oda.oregon.gov.

