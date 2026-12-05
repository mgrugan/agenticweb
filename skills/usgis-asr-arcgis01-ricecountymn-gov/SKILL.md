# Rice County GIS

Public records and map data published by Rice County GIS in the United States: Tax Parcels, Rice County, Minnesota, Address Points, Rice County, Minnesota, Tax Parcel Points, Rice County, Minnesota.

- **Category:** government
- **Website:** https://asr-arcgis01.ricecountymn.gov/arcgis/rest/services
- **API:** https://asr-arcgis01.ricecountymn.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Rice County GIS

`government.usgis_asr_arcgis01_r_services.list` · `GET /services` · passed 3/3 live tests, ~455 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_asr_arcgis01_r_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tax Parcels, Rice County, Minnesota (Rice County GIS)

`government.usgis_asr_arcgis01_r_top1.get` · `GET /services/Maps/TaxParcels/MapServer/1/query` · passed 3/3 live tests, ~418 ms

Tax Parcels in Rice County, Minnesota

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
  "action": "government.usgis_asr_arcgis01_r_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Address Points, Rice County, Minnesota (Rice County GIS)

`government.usgis_asr_arcgis01_r_top2.get` · `GET /services/Maps/Address/MapServer/0/query` · passed 3/3 live tests, ~5511 ms

Service to show the location of address points in Rice County, Minnesota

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
  "action": "government.usgis_asr_arcgis01_r_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://asr-arcgis01.ricecountymn.gov.

## Not used

- `/services/Maps/TaxParcelPoints/MapServer/0/query`: failed live test: site returned an error

