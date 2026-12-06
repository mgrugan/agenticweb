# Jefferson County GIS/Addressing Office

Public records and map data published by Jefferson County GIS/Addressing Office in the United States: Jefferson County WV - Addresses, Jefferson County WV - Roads, Jefferson County WV - Driveways.

- **Category:** government
- **Website:** https://gisarcweb.jeffersoncountywv.org/gisarcweb/rest/services
- **API:** https://gisarcweb.jeffersoncountywv.org/gisarcweb/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Jefferson County GIS/Addressing Office

`government.usgis_gisarcweb_jeff_services.list` · `GET /services` · passed 3/3 live tests, ~126 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisarcweb_jeff_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Jefferson County WV - Addresses (Jefferson County GIS/Addressing Office)

`government.usgis_gisarcweb_jeff_top1.get` · `GET /services/Base/Base_Addresses/MapServer/0/query` · passed 3/3 live tests, ~412 ms

Site address points for physical location addresses for Jefferson County, WV and all towns contained within. Data is updated in real time; current as of viewing date.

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
  "action": "government.usgis_gisarcweb_jeff_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Jefferson County WV - Roads (Jefferson County GIS/Addressing Office)

`government.usgis_gisarcweb_jeff_top2.get` · `GET /services/Base/Base_Roads/MapServer/0/query` · passed 3/3 live tests, ~151 ms

Layer includes all named roads in Jefferson County, WV. Data is updated in real time; current as of viewing date.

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
  "action": "government.usgis_gisarcweb_jeff_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Jefferson County WV - Driveways (Jefferson County GIS/Addressing Office)

`government.usgis_gisarcweb_jeff_top3.get` · `GET /services/Base/Base_Driveways/MapServer/0/query` · passed 3/3 live tests, ~141 ms

Driveways for Jefferson County, WV and all municipalities contained within.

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
  "action": "government.usgis_gisarcweb_jeff_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisarcweb.jeffersoncountywv.org.

