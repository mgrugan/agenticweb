# State of Nebraska

Public records and map data published by State of Nebraska in the United States: Highway Mile Markers, Streamgages, Major Streams.

- **Category:** government
- **Website:** https://gis.ne.gov/Enterprise/rest/services
- **API:** https://gis.ne.gov/Enterprise/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by State of Nebraska

`government.usgis_gis_ne_services.list` · `GET /services` · passed 3/3 live tests, ~193 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_ne_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Highway Mile Markers (State of Nebraska)

`government.usgis_gis_ne_top1.get` · `GET /services/Highway_Mile_Markers/FeatureServer/0/query` · passed 3/3 live tests, ~190 ms

This dataset is for use by the general public for mapping the general locations of the reference posts on Nebraska Highways.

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
  "action": "government.usgis_gis_ne_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Streamgages (State of Nebraska)

`government.usgis_gis_ne_top2.get` · `GET /services/Streamgages_DNR/FeatureServer/0/query` · passed 3/3 live tests, ~2479 ms

The Streamgages layer provides real-time stage and discharge data for stream gages within the State of Nebraska. This layer is updated every 15 minutes with the latest data fetched from multiple sources, including NeDNR, USGS, NWS, USBR, and USACE.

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
  "action": "government.usgis_gis_ne_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Major Streams (State of Nebraska)

`government.usgis_gis_ne_top3.get` · `GET /services/Major_Streams/FeatureServer/0/query` · passed 3/3 live tests, ~1070 ms

The Nebraska Department of Natural Resources has modified a version of the National Hydrography Dataset for program purposes. This shapefile contains a subset of the NHD Flowline layer. The NHD Flowline features contained are generally perennial, have a GNIS name associated with them, or both. Secti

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
  "action": "government.usgis_gis_ne_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by State of Nebraska

`government.usgis_gis_ne_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~237 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Highway_Mile_Markers"` |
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
  "action": "government.usgis_gis_ne_rows.get",
  "inputs": {
    "service": "Highway_Mile_Markers",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.ne.gov.

