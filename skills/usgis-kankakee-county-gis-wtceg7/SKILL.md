# Kankakee County GIS

Public records and map data published by Kankakee County GIS in the United States: Elected Officials 2022, Enterprise Zones, Zoning K3 Mapper Backup.

- **Category:** government
- **Website:** https://services2.arcgis.com/wtCeg7DiC1GyX2L9/arcgis/rest/services
- **API:** https://services2.arcgis.com/wtCeg7DiC1GyX2L9/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Kankakee County GIS

`government.usgis_kankakee_count_services.list` · `GET /services` · passed 3/3 live tests, ~345 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_kankakee_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Elected Officials 2022 (Kankakee County GIS)

`government.usgis_kankakee_count_top1.get` · `GET /services/Elected_Officials_2022/FeatureServer/0/query` · passed 3/3 live tests, ~163 ms

This Service is publicly accessible, and containing the vector data for The Kankakee County boundaries of Elected Officials. The data is not downloadable from this REST endpoint.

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
  "action": "government.usgis_kankakee_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Enterprise Zones (Kankakee County GIS)

`government.usgis_kankakee_count_top2.get` · `GET /services/Enterprise_Zones/FeatureServer/0/query` · passed 3/3 live tests, ~132 ms

This Service is publicly accessible, and containg the vector data for The Kankakee River Valley and Kankakee County Enterprise Zones. the data is not downloadable from this REST endpoint.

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
  "action": "government.usgis_kankakee_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning K3 Mapper Backup (Kankakee County GIS)

`government.usgis_kankakee_count_top3.get` · `GET /services/Zoning_K3_Mapper_Backup/FeatureServer/0/query` · passed 3/3 live tests, ~138 ms

Zoning for K3 Mapper Backup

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
  "action": "government.usgis_kankakee_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Kankakee County GIS

`government.usgis_kankakee_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Elected_Officials_2022"` |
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
  "action": "government.usgis_kankakee_count_rows.get",
  "inputs": {
    "service": "Elected_Officials_2022",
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

