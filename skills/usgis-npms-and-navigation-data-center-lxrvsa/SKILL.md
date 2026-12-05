# NPMS and Navigation Data Center

Public records and map data published by NPMS and Navigation Data Center in the United States: Waterways, ACS15 SocialDemo, SWPA HighwayTransit.

- **Category:** government
- **Website:** https://services3.arcgis.com/lxRvSaraHOQv9ykH/arcgis/rest/services
- **API:** https://services3.arcgis.com/lxRvSaraHOQv9ykH/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NPMS and Navigation Data Center

`government.usgis_npms_and_navig_services.list` · `GET /services` · passed 3/3 live tests, ~322 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_npms_and_navig_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Waterways (NPMS and Navigation Data Center)

`government.usgis_npms_and_navig_top1.get` · `GET /services/Waterways/FeatureServer/0/query` · passed 3/3 live tests, ~943 ms

U.S. Navigable waterways and port locations. Downloaded March 2017.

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
  "action": "government.usgis_npms_and_navig_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ACS15 SocialDemo (NPMS and Navigation Data Center)

`government.usgis_npms_and_navig_top2.get` · `GET /services/ACS15_SocialDemo/FeatureServer/0/query` · passed 3/3 live tests, ~890 ms

SWPA ACS 2015 Selected Social Characteristics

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
  "action": "government.usgis_npms_and_navig_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SWPA HighwayTransit (NPMS and Navigation Data Center)

`government.usgis_npms_and_navig_top3.get` · `GET /services/SWPA_HighwayTransit/FeatureServer/0/query` · passed 3/3 live tests, ~176 ms

SWPA Transit Routes that operate on highways I-376, I-79, and I-279 (2015 data)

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
  "action": "government.usgis_npms_and_navig_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NPMS and Navigation Data Center

`government.usgis_npms_and_navig_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~203 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Waterways"` |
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
  "action": "government.usgis_npms_and_navig_rows.get",
  "inputs": {
    "service": "Waterways",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

