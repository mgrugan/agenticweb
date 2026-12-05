# NJDEP

Public records and map data published by NJDEP in the United States: NAACC Road-Stream Crossing Assessments (Terrestrial Organism Passage) in New Jersey, Deed Notice Extent in New Jersey, Alternative Fueled Vehicle Fueling Stati….

- **Category:** government
- **Website:** https://mapsdep.nj.gov/arcgis/rest/services
- **API:** https://mapsdep.nj.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NJDEP

`government.usgis_mapsdep_nj_services.list` · `GET /services` · passed 3/3 live tests, ~71 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mapsdep_nj_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NAACC Road-Stream Crossing Assessments (Terrestrial Organism Passage) in New …

`government.usgis_mapsdep_nj_top1.get` · `GET /services/Applications/DEP_CHANJ/MapServer/0/query` · passed 3/3 live tests, ~1571 ms

The goal of the NAACC collaborative, is to develop common protocols and training for assessing road-stream crossings across the thirteen-state region, and to house the field data collecting using those protocols, in a regional database that is accessible to the public. The purpose for creating a fil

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
  "action": "government.usgis_mapsdep_nj_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Deed Notice Extent in New Jersey (NJDEP)

`government.usgis_mapsdep_nj_top2.get` · `GET /services/Features/Environmental/MapServer/85/query` · passed 3/3 live tests, ~78 ms

The deed notice boundary (polygon) was developed to provide information regarding the spatial extent of soil contamination, as well as information regarding engineering controls (eg. cap or fence) and contamination found in the soils above the appropriate standard. This is aimed to help preserve ade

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
  "action": "government.usgis_mapsdep_nj_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Alternative Fueled Vehicle Fueling Stations for New Jersey (NJDEP)

`government.usgis_mapsdep_nj_top3.get` · `GET /services/Features/Structures/MapServer/0/query` · passed 3/3 live tests, ~74 ms

The purpose of this data is to identify the locations of publicly accessible Alternative Fueled Vehicle (AFV) Fueling Stations. The data can be used by Alternative Fueled Vehicle owners, government entities and other stakeholders to identify existing fueling locations and plan for future infrastruct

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
  "action": "government.usgis_mapsdep_nj_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://mapsdep.nj.gov.

