# Kalamazoo County Department of Planning & Community Development

Public records and map data published by Kalamazoo County Department of Planning & Community Development in the United States: Wetlands, MajorRoads, Plats.

- **Category:** government
- **Website:** https://services3.arcgis.com/RGltUbqpl4h9E3Qh/arcgis/rest/services
- **API:** https://services3.arcgis.com/RGltUbqpl4h9E3Qh/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Kalamazoo County Department of Planni…

`government.usgis_kalamazoo_coun_services.list` · `GET /services` · passed 3/3 live tests, ~151 ms

List the map data services published by Kalamazoo County Department of Planning & Community Development

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_kalamazoo_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MajorRoads (Kalamazoo County Department of Planning & Community Development)

`government.usgis_kalamazoo_coun_top2.get` · `GET /services/MajorRoads/FeatureServer/0/query` · passed 3/3 live tests, ~150 ms

Kalamazoo County major roads and highways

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
  "action": "government.usgis_kalamazoo_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Plats (Kalamazoo County Department of Planning & Community Development)

`government.usgis_kalamazoo_coun_top3.get` · `GET /services/Plats/FeatureServer/0/query` · passed 3/3 live tests, ~197 ms

This dataset represents plats and condominiums in Kalamazoo County, MI. The dataset was assembled over time through either simple geometric construction or...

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
  "action": "government.usgis_kalamazoo_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/Wetlands/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

