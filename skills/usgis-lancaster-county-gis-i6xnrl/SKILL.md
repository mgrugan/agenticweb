# Lancaster County GIS

Public records and map data published by Lancaster County GIS in the United States: Parcels, Municipal Wards, School Districts.

- **Category:** government
- **Website:** https://services1.arcgis.com/I6XnrlnguPDoEObn/arcgis/rest/services
- **API:** https://services1.arcgis.com/I6XnrlnguPDoEObn/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Lancaster County GIS

`government.usgis_lancaster_coun_services.list` · `GET /services` · passed 3/3 live tests, ~280 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_lancaster_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels (Lancaster County GIS)

`government.usgis_lancaster_coun_top1.get` · `GET /services/Parcels_HUBnew/FeatureServer/0/query` · passed 3/3 live tests, ~135 ms

Data created for Lancaster County Assessment Office. Intended for illustration and demonstration purposes only. This parcel layer is used in our public applications and Planning's Osmium site.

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
  "action": "government.usgis_lancaster_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Municipal Wards (Lancaster County GIS)

`government.usgis_lancaster_coun_top2.get` · `GET /services/Muniward/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

Municipal Ward boundaries in Lancaster County.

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
  "action": "government.usgis_lancaster_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### School Districts (Lancaster County GIS)

`government.usgis_lancaster_coun_top3.get` · `GET /services/School_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

School District boundaries for the county of Lancaster.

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
  "action": "government.usgis_lancaster_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Lancaster County GIS

`government.usgis_lancaster_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~115 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels_HUBnew"` |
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
  "action": "government.usgis_lancaster_coun_rows.get",
  "inputs": {
    "service": "Parcels_HUBnew",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

