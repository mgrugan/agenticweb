# Vilas County Land Information

Public records and map data published by Vilas County Land Information in the United States: Roads (Basic), District Parcels, Government Units.

- **Category:** government
- **Website:** https://maps.vilascountywi.gov/vilasgis/rest/services
- **API:** https://maps.vilascountywi.gov/vilasgis/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Vilas County Land Information

`government.usgis_maps_vilascoun_services.list` · `GET /services` · passed 3/3 live tests, ~856 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_vilascoun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Roads (Basic) (Vilas County Land Information)

`government.usgis_maps_vilascoun_top1.get` · `GET /services/V4/RoadCenterlines/MapServer/0/query` · passed 3/3 live tests, ~187 ms

Road centerlines for Vilas County, Wisconsin symbolized in a fashion for general reference.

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
  "action": "government.usgis_maps_vilascoun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### District Parcels (Vilas County Land Information)

`government.usgis_maps_vilascoun_top2.get` · `GET /services/V4/DistrictTaxParcels/FeatureServer/0/query` · passed 3/3 live tests, ~636 ms

Special district tax parcel polygons with ownership in Vilas County, Wisconsin.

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
  "action": "government.usgis_maps_vilascoun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Government Units (Vilas County Land Information)

`government.usgis_maps_vilascoun_top3.get` · `GET /services/V4/GovernmentUnits/FeatureServer/0/query` · passed 3/3 live tests, ~161 ms

Government units in Vilas County, Wisconsin.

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
  "action": "government.usgis_maps_vilascoun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.vilascountywi.gov.

