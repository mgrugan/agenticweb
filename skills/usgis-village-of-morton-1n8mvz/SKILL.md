# Village of Morton

Public records and map data published by Village of Morton in the United States: MortonEnterpriseZone, MortonLandParcels AGOL, Morton LandParcels 030716.

- **Category:** government
- **Website:** https://services3.arcgis.com/1N8MvzKOD4JGoLTu/arcgis/rest/services
- **API:** https://services3.arcgis.com/1N8MvzKOD4JGoLTu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Village of Morton

`government.usgis_village_of_mor_services.list` · `GET /services` · passed 3/3 live tests, ~159 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_village_of_mor_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MortonEnterpriseZone (Village of Morton)

`government.usgis_village_of_mor_top1.get` · `GET /services/MortonEnterpriseZone/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Village of Morton's Enterprise Zone - Current as of February 2023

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
  "action": "government.usgis_village_of_mor_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MortonLandParcels AGOL (Village of Morton)

`government.usgis_village_of_mor_top2.get` · `GET /services/MortonLandParcels_AGOL/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

Village of Morton Land Parcels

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
  "action": "government.usgis_village_of_mor_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Morton LandParcels 030716 (Village of Morton)

`government.usgis_village_of_mor_top3.get` · `GET /services/Morton_LandParcels_032815/FeatureServer/0/query` · passed 3/3 live tests, ~184 ms

Village of Morton Land Parcels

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
  "action": "government.usgis_village_of_mor_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Village of Morton

`government.usgis_village_of_mor_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MortonEnterpriseZone"` |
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
  "action": "government.usgis_village_of_mor_rows.get",
  "inputs": {
    "service": "MortonEnterpriseZone",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

