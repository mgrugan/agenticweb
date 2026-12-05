# San Luis Valley GIS/GPS Authority Integrated Land Services

Public records and map data published by San Luis Valley GIS/GPS Authority Integrated Land Services in the United States: Saguache County Public Lands, SaguVotingPrecincts, Elk Winter Range.

- **Category:** government
- **Website:** https://services1.arcgis.com/zH7gQ37AKcpvTX6d/arcgis/rest/services
- **API:** https://services1.arcgis.com/zH7gQ37AKcpvTX6d/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by San Luis Valley GIS/GPS Authority Int…

`government.usgis_san_luis_valle_services.list` · `GET /services` · passed 3/3 live tests, ~140 ms

List the map data services published by San Luis Valley GIS/GPS Authority Integrated Land Services

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_san_luis_valle_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Saguache County Public Lands (San Luis Valley GIS/GPS Authority Integrated La…

`government.usgis_san_luis_valle_top1.get` · `GET /services/SaguachePublicLands_2023/FeatureServer/2/query` · passed 3/3 live tests, ~159 ms

Public lands within Saguache County, CO. Original datasetfrom Colorado Ownership, Management and Protection (COMap) project. The current dataset is edited to the local parcel layer of Saguache County.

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
  "action": "government.usgis_san_luis_valle_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SaguVotingPrecincts (San Luis Valley GIS/GPS Authority Integrated Land Services)

`government.usgis_san_luis_valle_top2.get` · `GET /services/SaguVotingPrecincts/FeatureServer/30/query` · passed 3/3 live tests, ~109 ms

Voting precincts for the County of Saguache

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
  "action": "government.usgis_san_luis_valle_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Elk Winter Range (San Luis Valley GIS/GPS Authority Integrated Land Services)

`government.usgis_san_luis_valle_top3.get` · `GET /services/Elk_Winter_Range/FeatureServer/0/query` · passed 3/3 live tests, ~127 ms

This is part of the Natural Diversity Information Source, which provides information on wildlife distributions to public and private agencies and individuals, for environmental assessment, proprietary land management resource planning and general scientific reference.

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
  "action": "government.usgis_san_luis_valle_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by San Luis Valley GIS/GPS Authority I…

`government.usgis_san_luis_valle_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~101 ms

Get rows from any data layer published by San Luis Valley GIS/GPS Authority Integrated Land Services

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SaguachePublicLands_2023"` |
| `layer` | yes | integer | `2` |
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
  "action": "government.usgis_san_luis_valle_rows.get",
  "inputs": {
    "service": "SaguachePublicLands_2023",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

