# Lee County GIS

Public records and map data published by Lee County GIS in the United States: AGOL AllParkPoints, AGOL LeeAlert FEATURE Hosted, Evacuation Zones.

- **Category:** government
- **Website:** https://services2.arcgis.com/LvWGAAhHwbCJ2GMP/arcgis/rest/services
- **API:** https://services2.arcgis.com/LvWGAAhHwbCJ2GMP/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Lee County GIS

`government.usgis_lee_county_gis_services.list` · `GET /services` · passed 3/3 live tests, ~2803 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_lee_county_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AGOL AllParkPoints (Lee County GIS)

`government.usgis_lee_county_gis_top1.get` · `GET /services/AGOL_AllParkPoints/FeatureServer/0/query` · passed 3/3 live tests, ~137 ms

All Park Data Points to be updated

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
  "action": "government.usgis_lee_county_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AGOL LeeAlert FEATURE Hosted (Lee County GIS)

`government.usgis_lee_county_gis_top2.get` · `GET /services/AGOL_LeeAlert_FEATURE_Hosted/FeatureServer/0/query` · passed 3/3 live tests, ~125 ms

Evac Areas and Shelters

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
  "action": "government.usgis_lee_county_gis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Evacuation Zones (Lee County GIS)

`government.usgis_lee_county_gis_top3.get` · `GET /services/NewEvacZones_PublishAGOL/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

Evacuation Zones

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
  "action": "government.usgis_lee_county_gis_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Lee County GIS

`government.usgis_lee_county_gis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~103 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AGOL_AllParkPoints"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_lee_county_gis_rows.get",
  "inputs": {
    "service": "AGOL_AllParkPoints",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

