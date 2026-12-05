# GIS Division of the Utah County Information Systems Department

Public records and map data published by GIS Division of the Utah County Information Systems Department in the United States: Utah County Parcels, Live Parcels, ULVTrackPoint FS.

- **Category:** government
- **Website:** https://maps.utahcounty.gov/arcgis/rest/services
- **API:** https://maps.utahcounty.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by GIS Division of the Utah County Infor…

`government.usgis_maps_utahcount_services.list` · `GET /services` · passed 3/3 live tests, ~62 ms

List the map data services published by GIS Division of the Utah County Information Systems Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_utahcount_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Utah County Parcels (GIS Division of the Utah County Information Systems Depa…

`government.usgis_maps_utahcount_top1.get` · `GET /services/Parcels/Parcel_TaxParcels_Simple_wgs84/MapServer/0/query` · passed 3/3 live tests, ~59 ms

Utah County Parcels, published by GIS Division of the Utah County Information Systems Department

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
  "action": "government.usgis_maps_utahcount_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Live Parcels (GIS Division of the Utah County Information Systems Department)

`government.usgis_maps_utahcount_top2.get` · `GET /services/Assessor/Assr_Parcels/MapServer/0/query` · passed 3/3 live tests, ~59 ms

Live parcel data from Utah County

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
  "action": "government.usgis_maps_utahcount_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ULVTrackPoint FS (GIS Division of the Utah County Information Systems Departm…

`government.usgis_maps_utahcount_top3.get` · `GET /services/Mosquito/ULVTrackPoint_FS/FeatureServer/0/query` · passed 3/3 live tests, ~1000 ms

ULVTrackPoint FS, published by GIS Division of the Utah County Information Systems Department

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
  "action": "government.usgis_maps_utahcount_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.utahcounty.gov.

