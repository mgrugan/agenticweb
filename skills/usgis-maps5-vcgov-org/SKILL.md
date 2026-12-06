# Volusia IT GIS\LIS

Public records and map data published by Volusia IT GIS\LIS in the United States: Elevation Certificates, Volusia Forever Acquisitions, County Council Districts.

- **Category:** government
- **Website:** https://maps5.vcgov.org/arcgis/rest/services
- **API:** https://maps5.vcgov.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Volusia IT GIS\LIS

`government.usgis_maps5_vcgov_services.list` · `GET /services` · passed 3/3 live tests, ~103 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps5_vcgov_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Elevation Certificates (Volusia IT GIS\LIS)

`government.usgis_maps5_vcgov_top1.get` · `GET /services/AMANDA_Features/MapServer/0/query` · passed 3/3 live tests, ~156 ms

Properties that have Elevation Certificates on them.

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
  "action": "government.usgis_maps5_vcgov_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Volusia Forever Acquisitions (Volusia IT GIS\LIS)

`government.usgis_maps5_vcgov_top2.get` · `GET /services/Resource_Stewardship/VolusiaForever/MapServer/0/query` · passed 3/3 live tests, ~182 ms

Volusia Forever Acquisitions, published by Volusia IT GIS\LIS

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
  "action": "government.usgis_maps5_vcgov_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County Council Districts (Volusia IT GIS\LIS)

`government.usgis_maps5_vcgov_top3.get` · `GET /services/Open_Data/Open_Data_2/FeatureServer/2/query` · passed 3/3 live tests, ~120 ms

County Council Districts in Volusia County, FL.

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
  "action": "government.usgis_maps5_vcgov_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps5.vcgov.org.

