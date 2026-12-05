# pub.sagis.org

Public records and map data published by pub.sagis.org in the United States: Parcel Digest 2025, Stormwater Ditches (Chatham), Docks and Causeways - Chatham DPLAT.

- **Category:** government
- **Website:** https://pub.sagis.org/arcgis/rest/services
- **API:** https://pub.sagis.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by pub.sagis.org

`government.usgis_pub_sagis_services.list` · `GET /services` · passed 3/3 live tests, ~59 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pub_sagis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcel Digest 2025 (pub.sagis.org)

`government.usgis_pub_sagis_top1.get` · `GET /services/OpenData/Parcels/MapServer/0/query` · passed 3/3 live tests, ~285 ms

2025 Parcel Digest for Chatham County, Georgia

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
  "action": "government.usgis_pub_sagis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Stormwater Ditches (Chatham) (pub.sagis.org)

`government.usgis_pub_sagis_top2.get` · `GET /services/OpenData/Hydrology/MapServer/0/query` · passed 3/3 live tests, ~5353 ms

This database serves as the home of Storm Water Ditches. Not all features in this layer are maintained by Chatham County, Georgia, or are necessarily reported as Municipal Separate Storm Sewer System (MS4).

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
  "action": "government.usgis_pub_sagis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Docks and Causeways - Chatham DPLAT (pub.sagis.org)

`government.usgis_pub_sagis_top3.get` · `GET /services/OpenData/DPLAT_Chatham/MapServer/0/query` · passed 3/3 live tests, ~2643 ms

County-wide inventory of docks and causeways.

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
  "action": "government.usgis_pub_sagis_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://pub.sagis.org.

