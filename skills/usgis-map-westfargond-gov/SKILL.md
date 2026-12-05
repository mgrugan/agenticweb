# West Fargo GIS

Public records and map data published by West Fargo GIS in the United States: WetUtilities, Offenses Public Crime Map, West Fargo Streets.

- **Category:** government
- **Website:** https://map.westfargond.gov/arcgis/rest/services
- **API:** https://map.westfargond.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by West Fargo GIS

`government.usgis_map_westfargon_services.list` · `GET /services` · passed 3/3 live tests, ~92 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_map_westfargon_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WetUtilities (West Fargo GIS)

`government.usgis_map_westfargon_top1.get` · `GET /services/PublicWorks/WetUtilities/FeatureServer/403/query` · passed 3/3 live tests, ~137 ms

Water, sewer, and stormwater utility data for the City of West Fargo.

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
  "action": "government.usgis_map_westfargon_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Offenses Public Crime Map (West Fargo GIS)

`government.usgis_map_westfargon_top2.get` · `GET /services/PoliceDepartment/NewWorldDataPublic/FeatureServer/0/query` · passed 3/3 live tests, ~663 ms

West Fargo Police Department offense data from September 1, 2019. Does not include any open or reopened cases. All addresses have been redacted to the block range.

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
  "action": "government.usgis_map_westfargon_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### West Fargo Streets (West Fargo GIS)

`government.usgis_map_westfargon_top3.get` · `GET /services/LINK_PublicCity/MapServer/253/query` · passed 3/3 live tests, ~180 ms

West Fargo Streets, published by West Fargo GIS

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
  "action": "government.usgis_map_westfargon_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://map.westfargond.gov.

