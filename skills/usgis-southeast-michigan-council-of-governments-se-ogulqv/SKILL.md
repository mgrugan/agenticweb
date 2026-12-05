# Southeast Michigan Council of Governments (SEMCOG)

Public records and map data published by Southeast Michigan Council of Governments (SEMCOG) in the United States: Parcel Addresses, SEMCOG BuildingFootprints, Police Districts.

- **Category:** government
- **Website:** https://services8.arcgis.com/oGUlQVwqEiX7aF12/arcgis/rest/services
- **API:** https://services8.arcgis.com/oGUlQVwqEiX7aF12/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Southeast Michigan Council of Governm…

`government.usgis_southeast_mich_services.list` · `GET /services` · passed 3/3 live tests, ~156 ms

List the map data services published by Southeast Michigan Council of Governments (SEMCOG)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_southeast_mich_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcel Addresses (Southeast Michigan Council of Governments (SEMCOG))

`government.usgis_southeast_mich_top1.get` · `GET /services/Parcel_Addresses/FeatureServer/1/query` · passed 3/3 live tests, ~73 ms

City of Warren parcels and addresses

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
  "action": "government.usgis_southeast_mich_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SEMCOG BuildingFootprints (Southeast Michigan Council of Governments (SEMCOG))

`government.usgis_southeast_mich_top2.get` · `GET /services/SEMCOG_BuildingFootprints/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

SEMCOG's building footprints layer was developed as input data to our long range development forecast, specifically to identify the size and geometry of...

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
  "action": "government.usgis_southeast_mich_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Police Districts (Southeast Michigan Council of Governments (SEMCOG))

`government.usgis_southeast_mich_top3.get` · `GET /services/Police_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Police Districts for the City of Warren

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
  "action": "government.usgis_southeast_mich_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Southeast Michigan Council of Gover…

`government.usgis_southeast_mich_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

Get rows from any data layer published by Southeast Michigan Council of Governments (SEMCOG)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcel_Addresses"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_southeast_mich_rows.get",
  "inputs": {
    "service": "Parcel_Addresses",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

