# Lake County GIS

Public records and map data published by Lake County GIS in the United States: Roads, Parcels 07, Evacuation Zones Public.

- **Category:** government
- **Website:** https://services1.arcgis.com/NlvHF2FHoAfPIDvG/arcgis/rest/services
- **API:** https://services1.arcgis.com/NlvHF2FHoAfPIDvG/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Lake County GIS

`government.usgis_lake_county_gi_services.list` · `GET /services` · passed 3/3 live tests, ~725 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_lake_county_gi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Roads (Lake County GIS)

`government.usgis_lake_county_gi_top1.get` · `GET /services/Roads_AGOL_2/FeatureServer/6/query` · passed 3/3 live tests, ~820 ms

Transportation network for Lake County, MN.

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
  "action": "government.usgis_lake_county_gi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels 07 (Lake County GIS)

`government.usgis_lake_county_gi_top2.get` · `GET /services/Parcels_07/FeatureServer/48/query` · passed 3/3 live tests, ~113 ms

Approximate representation of real property in Lake County, MN.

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
  "action": "government.usgis_lake_county_gi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Evacuation Zones Public (Lake County GIS)

`government.usgis_lake_county_gi_top3.get` · `GET /services/Evacuation_Zones_Public/FeatureServer/0/query` · passed 3/3 live tests, ~61 ms

Lake County fire safety evacuation zones. Zones updated upon fire incident.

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
  "action": "government.usgis_lake_county_gi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Lake County GIS

`government.usgis_lake_county_gi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~70 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Roads_AGOL_2"` |
| `layer` | yes | integer | `6` |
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
  "action": "government.usgis_lake_county_gi_rows.get",
  "inputs": {
    "service": "Roads_AGOL_2",
    "layer": 6,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

