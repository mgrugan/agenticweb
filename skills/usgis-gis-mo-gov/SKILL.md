# gis.mo.gov

Public records and map data published by gis.mo.gov in the United States: Tick Diseases Annual Cases per 100k, Hospitals, Veteran Service Officer - Old.

- **Category:** government
- **Website:** https://gis.mo.gov/arcgis/rest/services
- **API:** https://gis.mo.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.mo.gov

`government.usgis_gis_mo_services.list` · `GET /services` · passed 3/3 live tests, ~437 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_mo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Tick Diseases Annual Cases per 100k (gis.mo.gov)

`government.usgis_gis_mo_top1.get` · `GET /services/DHSS/Tick_Diseases_Annual_Cases_per_100k/FeatureServer/0/query` · passed 3/3 live tests, ~4805 ms

Summary of cases of tick diseases per 100k people by county in Missouri for DHSS's Tickborne Disease Story Map.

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
  "action": "government.usgis_gis_mo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Hospitals (gis.mo.gov)

`government.usgis_gis_mo_top2.get` · `GET /services/DHSS/medicalFacility/MapServer/0/query` · passed 3/3 live tests, ~649 ms

Hospitals, published by gis.mo.gov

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
  "action": "government.usgis_gis_mo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Veteran Service Officer - Old (gis.mo.gov)

`government.usgis_gis_mo_top3.get` · `GET /services/DPS/VeteranService/MapServer/1/query` · passed 3/3 live tests, ~410 ms

Veteran Service Officers in Missouri. Veteran Service Officers will help you write and submit your benefits claims to the VA. Their services are free.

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
  "action": "government.usgis_gis_mo_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.mo.gov.

