# NCES EDGE

Public records and map data published by NCES EDGE in the United States: Public School Locations 2022-23, Locales 2024, Postsecondary School Locations 2019-20.

- **Category:** government
- **Website:** https://nces.ed.gov/opengis/rest/services
- **API:** https://nces.ed.gov/opengis/rest
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NCES EDGE

`government.usgis_nces_ed_services.list` · `GET /services` · passed 3/3 live tests, ~205 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nces_ed_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Public School Locations 2022-23 (NCES EDGE)

`government.usgis_nces_ed_top1.get` · `GET /services/K12_School_Locations/EDGE_GEOCODE_PUBLICSCH_2223/MapServer/0/query` · passed 3/3 live tests, ~132 ms

2022-2023 point locations of public elementary and secondary schools created by the National Center for Education Statistics' (NCES) Education Demographic and Geographic Estimates (EDGE) program.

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
  "action": "government.usgis_nces_ed_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Locales 2024 (NCES EDGE)

`government.usgis_nces_ed_top2.get` · `GET /services/Locale_Boundaries/EDGE_LOCALE24_US/MapServer/1/query` · passed 3/3 live tests, ~302 ms

This layer shows geographic boundaries created by the National Center for Education Statistics’ (NCES) Education Demographic and Geographic Estimates (EDGE) program that classify communities into twelve locales ranging from Large Cities to Remote Rural areas based on TL 2024 and the 2020 Urban Stand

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
  "action": "government.usgis_nces_ed_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Postsecondary School Locations 2019-20 (NCES EDGE)

`government.usgis_nces_ed_top3.get` · `GET /services/Postsecondary_School_Locations/EDGE_GEOCODE_POSTSECONDARYSCH_1920/MapServer/0/query` · passed 3/3 live tests, ~139 ms

Point locations of postsecondary schools from the 2019-2020 Integrated Postsecondary Education Data System (IPEDS) created by the National Center for Education Statistics' (NCES) Education Demographic and Geographic Estimates (EDGE) program.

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
  "action": "government.usgis_nces_ed_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://nces.ed.gov.

