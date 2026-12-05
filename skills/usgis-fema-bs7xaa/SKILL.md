# FEMA

Public records and map data published by FEMA in the United States: TOWNS, Flood Hazard, Parcels.

- **Category:** government
- **Website:** https://services5.arcgis.com/BS7xAap9C8CqR5BC/arcgis/rest/services
- **API:** https://services5.arcgis.com/BS7xAap9C8CqR5BC/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by FEMA

`government.usgis_fema_bs7xaa_services.list` · `GET /services` · passed 3/3 live tests, ~177 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_fema_bs7xaa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Flood Hazard (FEMA)

`government.usgis_fema_bs7xaa_top2.get` · `GET /services/Flood_Hazard/FeatureServer/0/query` · passed 3/3 live tests, ~137 ms

FEMA Flood Hazard Layer November 4, 2010, Pocahontas County WV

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
  "action": "government.usgis_fema_bs7xaa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels (FEMA)

`government.usgis_fema_bs7xaa_top3.get` · `GET /services/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~718 ms

Pocahontas County Tax Assessment Parcels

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
  "action": "government.usgis_fema_bs7xaa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/TOWNS/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

