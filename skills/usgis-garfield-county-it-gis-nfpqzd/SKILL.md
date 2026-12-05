# Garfield County IT/GIS

Public records and map data published by Garfield County IT/GIS in the United States: Evacuations Map Layers, Derby Fire Evacuation Zones.

- **Category:** government
- **Website:** https://services1.arcgis.com/nfpqZdY6vs2HwXa1/arcgis/rest/services
- **API:** https://services1.arcgis.com/nfpqZdY6vs2HwXa1/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Garfield County IT/GIS

`government.usgis_garfield_count_services.list` · `GET /services` · passed 3/3 live tests, ~126 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_garfield_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Evacuations Map Layers (Garfield County IT/GIS)

`government.usgis_garfield_count_top1.get` · `GET /services/Dry_Creek_Fire_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~115 ms

Garfield County, Colorado - Evacuations Map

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
  "action": "government.usgis_garfield_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Derby Fire Evacuation Zones (Garfield County IT/GIS)

`government.usgis_garfield_count_top2.get` · `GET /services/DerbyFireEvac_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

Evacuation zones for Derby Fire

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
  "action": "government.usgis_garfield_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Garfield County IT/GIS

`government.usgis_garfield_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Dry_Creek_Fire_WFL1"` |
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
  "action": "government.usgis_garfield_count_rows.get",
  "inputs": {
    "service": "Dry_Creek_Fire_WFL1",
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

