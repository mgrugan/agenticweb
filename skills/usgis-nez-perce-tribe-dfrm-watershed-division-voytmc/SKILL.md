# Nez Perce Tribe DFRM - Watershed Division

Public records and map data published by Nez Perce Tribe DFRM - Watershed Division in the United States: Lolo Selway Geographic Review Map WFL1, Lolo Selway Results Map WFL1, WebMap2.

- **Category:** government
- **Website:** https://services5.arcgis.com/VoYTMCxUgJQF43at/arcgis/rest/services
- **API:** https://services5.arcgis.com/VoYTMCxUgJQF43at/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Nez Perce Tribe DFRM - Watershed Divi…

`government.usgis_nez_perce_trib_services.list` · `GET /services` · passed 3/3 live tests, ~311 ms

List the map data services published by Nez Perce Tribe DFRM - Watershed Division

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nez_perce_trib_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Lolo Selway Geographic Review Map WFL1 (Nez Perce Tribe DFRM - Watershed Divi…

`government.usgis_nez_perce_trib_top1.get` · `GET /services/Lolo_Selway_Geographic_Review_Map_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~120 ms

Information for the 2021 BPA Geographic Review of the Lolo/Selway Watershed Restoration (Project # 1196-077-02) proposal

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
  "action": "government.usgis_nez_perce_trib_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Lolo Selway Results Map WFL1 (Nez Perce Tribe DFRM - Watershed Division)

`government.usgis_nez_perce_trib_top2.get` · `GET /services/Lolo_Selway_Results_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

NPT Projects in Lolo and Selway watersheds from 2013-2020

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
  "action": "government.usgis_nez_perce_trib_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WebMap2 (Nez Perce Tribe DFRM - Watershed Division)

`government.usgis_nez_perce_trib_top3.get` · `GET /services/WebMap2/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

Collection of fisheries related features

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
  "action": "government.usgis_nez_perce_trib_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Nez Perce Tribe DFRM - Watershed Di…

`government.usgis_nez_perce_trib_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~27 ms

Get rows from any data layer published by Nez Perce Tribe DFRM - Watershed Division

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Lolo_Selway_Geographic_Review_Map_WFL1"` |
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
  "action": "government.usgis_nez_perce_trib_rows.get",
  "inputs": {
    "service": "Lolo_Selway_Geographic_Review_Map_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

