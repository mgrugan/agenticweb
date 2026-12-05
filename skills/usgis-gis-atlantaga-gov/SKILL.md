# Atlanta Department of City Planning GIS

Public records and map data published by Atlanta Department of City Planning GIS in the United States: MRPA Buffer, FEMA Flood Zone, Tax Allocation District.

- **Category:** government
- **Website:** https://gis.atlantaga.gov/dpcd/rest/services
- **API:** https://gis.atlantaga.gov/dpcd/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Atlanta Department of City Planning GIS

`government.usgis_gis_atlantaga_services.list` · `GET /services` · passed 3/3 live tests, ~40 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_atlantaga_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MRPA Buffer (Atlanta Department of City Planning GIS)

`government.usgis_gis_atlantaga_top1.get` · `GET /services/LandUsePlanning/LandUsePlanning/MapServer/0/query` · passed 3/3 live tests, ~491 ms

Metropolitan River Protection Act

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
  "action": "government.usgis_gis_atlantaga_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FEMA Flood Zone (Atlanta Department of City Planning GIS)

`government.usgis_gis_atlantaga_top2.get` · `GET /services/ReferenceData/ReferenceData/MapServer/0/query` · passed 3/3 live tests, ~51 ms

FEMA Flood Zone, published by Atlanta Department of City Planning GIS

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
  "action": "government.usgis_gis_atlantaga_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tax Allocation District (Atlanta Department of City Planning GIS)

`government.usgis_gis_atlantaga_top3.get` · `GET /services/LandUsePlanning/IncentiveZone/MapServer/5/query` · passed 3/3 live tests, ~402 ms

Tax Allocation District, published by Atlanta Department of City Planning GIS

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
  "action": "government.usgis_gis_atlantaga_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.atlantaga.gov.

