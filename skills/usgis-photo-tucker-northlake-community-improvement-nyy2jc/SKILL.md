# Photo: Tucker-Northlake Community Improvement District.

Public records and map data published by Photo: Tucker-Northlake Community Improvement District. in the United States: EV Charging Stations in the Tucker-Northlake CID, Tucker-Northlake CID Parcels, Streetlights in the Tucker-Northlake CID.

- **Category:** government
- **Website:** https://services7.arcgis.com/Nyy2jc5etPxstAcD/arcgis/rest/services
- **API:** https://services7.arcgis.com/Nyy2jc5etPxstAcD/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Photo: Tucker-Northlake Community Imp…

`government.usgis_photo_tucker_n_services.list` · `GET /services` · passed 3/3 live tests, ~207 ms

List the map data services published by Photo: Tucker-Northlake Community Improvement District.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_photo_tucker_n_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### EV Charging Stations in the Tucker-Northlake CID (Photo: Tucker-Northlake Com…

`government.usgis_photo_tucker_n_top1.get` · `GET /services/EV_Charging_Stations/FeatureServer/0/query` · passed 3/3 live tests, ~124 ms

Electric vehicle (EV) charging stations within the Tucker-Northlake Community Improvement District (CID).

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
  "action": "government.usgis_photo_tucker_n_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tucker-Northlake CID Parcels (Photo: Tucker-Northlake Community Improvement D…

`government.usgis_photo_tucker_n_top2.get` · `GET /services/Northlake_CID_Parcels/FeatureServer/11/query` · passed 3/3 live tests, ~97 ms

Contributing status of parcels within Tucker-Northlake Communiuty Improvement District (CID).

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
  "action": "government.usgis_photo_tucker_n_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Streetlights in the Tucker-Northlake CID (Photo: Tucker-Northlake Community I…

`government.usgis_photo_tucker_n_top3.get` · `GET /services/CID_Street_Lights/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

Streetlights within the Tucker-Northlake Community Improvement District (CID) designated by usage. Vehicular or pedestrian.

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
  "action": "government.usgis_photo_tucker_n_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Photo: Tucker-Northlake Community I…

`government.usgis_photo_tucker_n_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~29 ms

Get rows from any data layer published by Photo: Tucker-Northlake Community Improvement District.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"EV_Charging_Stations"` |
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
  "action": "government.usgis_photo_tucker_n_rows.get",
  "inputs": {
    "service": "EV_Charging_Stations",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

