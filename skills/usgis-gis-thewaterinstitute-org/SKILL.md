# CRCL

Public records and map data published by CRCL in the United States: LA Offshore Reefs Terrebone And Barataria, CRCL Oyster Reefs, CPRA Projects for Barataria and Terrebone.

- **Category:** government
- **Website:** https://gis.thewaterinstitute.org/twimanager/rest/services
- **API:** https://gis.thewaterinstitute.org/twimanager/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by CRCL

`government.usgis_gis_thewaterin_services.list` · `GET /services` · passed 3/3 live tests, ~503 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_thewaterin_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### LA Offshore Reefs Terrebone And Barataria (CRCL)

`government.usgis_gis_thewaterin_top1.get` · `GET /services/Hosted/LA_OffshoreReefs_TerreboneAndBarataria/FeatureServer/0/query` · passed 3/3 live tests, ~431 ms

Selection of offshore reefs near Terrebone and Barataria Bay, from the Louisiana Artificial Reefs Program, by LDWF.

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
  "action": "government.usgis_gis_thewaterin_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CRCL Oyster Reefs (CRCL)

`government.usgis_gis_thewaterin_top2.get` · `GET /services/Hosted/CRCL_Oyster_Reefs/FeatureServer/0/query` · passed 3/3 live tests, ~393 ms

Location of oyster reefs built by CRCL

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
  "action": "government.usgis_gis_thewaterin_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CPRA Projects for Barataria and Terrebone (CRCL)

`government.usgis_gis_thewaterin_top3.get` · `GET /services/Hosted/CPRA_Polys_BaratariaAndTerrebone/FeatureServer/0/query` · passed 3/3 live tests, ~461 ms

Polygon feature with a subset of projects corresponding to Barataria and Terrebone, filtered from CPRA projects geodatabase. More information on the original polygon and its metadata can be found at the following link: https://cims.coastal.louisiana.gov/viewer/metadata/CPRA_Projects.xml#Spatial%20Da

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
  "action": "government.usgis_gis_thewaterin_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.thewaterinstitute.org.
Publishes llms.txt.

