# Isanti County GIS

Public records and map data published by Isanti County GIS in the United States: Tax Parcels, MinnesotaPublicWatersDelineations Public, GeopoliticalAreas public.

- **Category:** government
- **Website:** https://gis.co.isanti.mn.us/arcgis/rest/services
- **API:** https://gis.co.isanti.mn.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Isanti County GIS

`government.usgis_gis_isanti_mn_services.list` · `GET /services` · passed 3/3 live tests, ~49 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_isanti_mn_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tax Parcels (Isanti County GIS)

`government.usgis_gis_isanti_mn_top1.get` · `GET /services/LandRecords/TaxParcels_Public/FeatureServer/0/query` · passed 3/3 live tests, ~478 ms

The published representation of real property areas, combined with assessing and tax information from CAMA and Tax systems. Isanti County's Tax Parcel data is updated nightly.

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
  "action": "government.usgis_gis_isanti_mn_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MinnesotaPublicWatersDelineations Public (Isanti County GIS)

`government.usgis_gis_isanti_mn_top2.get` · `GET /services/Zoning/MinnesotaPublicWatersDelineations_Public/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

MinnesotaPublicWatersDelineations Public, published by Isanti County GIS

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
  "action": "government.usgis_gis_isanti_mn_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GeopoliticalAreas public (Isanti County GIS)

`government.usgis_gis_isanti_mn_top3.get` · `GET /services/LandRecords/GeopoliticalAreas_Public/FeatureServer/0/query` · passed 3/3 live tests, ~392 ms

The geographic extent of a political governance area or civil area.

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
  "action": "government.usgis_gis_isanti_mn_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.co.isanti.mn.us.

