# NCES EDGE School and College Locations (US)

Look up US public schools, colleges and school districts from the National Center for Education Statistics: names, addresses, coordinates, NCES and IPEDS ids, filtered by state, city or name.

- **Category:** education
- **Website:** https://nces.ed.gov/programs/edge/
- **API:** https://nces.ed.gov
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find US public schools (2022-23) by state, city or name

`education.us_nces_edge_school_schools.get` · `GET /opengis/rest/services/K12_School_Locations/EDGE_GEOCODE_PUBLICSCH_2223/MapServer/0/query` · passed 3/3 live tests, ~309 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"STATE='DC'"` |
| `outFields` | yes | string | `"NCESSCH,LEAID,NAME,STREET,CITY,STATE,ZIP,NMCNTY,LAT,LON"` |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "education.us_nces_edge_school_schools.get",
  "inputs": {
    "where": "STATE='DC'",
    "outFields": "NCESSCH,LEAID,NAME,STREET,CITY,STATE,ZIP,NMCNTY,LAT,LON",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Find US colleges and universities (IPEDS, 2022-23) by state, city or name

`education.us_nces_edge_school_colleges.get` · `GET /opengis/rest/services/Postsecondary_School_Locations/EDGE_GEOCODE_POSTSECONDARYSCH_2223/MapServer/0/query` · passed 3/3 live tests, ~178 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"STATE='DC'"` |
| `outFields` | yes | string | `"UNITID,NAME,STREET,CITY,STATE,ZIP,NMCNTY,LAT,LON"` |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "education.us_nces_edge_school_colleges.get",
  "inputs": {
    "where": "STATE='DC'",
    "outFields": "UNITID,NAME,STREET,CITY,STATE,ZIP,NMCNTY,LAT,LON",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Find US school districts by state or name (names and ids, no shapes)

`education.us_nces_edge_school_districts.get` · `GET /opengis/rest/services/School_District_Boundaries/EDGE_SCHOOLDISTRICT_TL23_SY2223/MapServer/0/query` · passed 3/3 live tests, ~245 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"STATEFP='50' AND NAME LIKE '%Burlington%'"` |
| `outFields` | yes | string | `"GEOID,NAME,STATEFP,LOGRADE,HIGRADE"` |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "education.us_nces_edge_school_districts.get",
  "inputs": {
    "where": "STATEFP='50' AND NAME LIKE '%Burlington%'",
    "outFields": "GEOID,NAME,STATEFP,LOGRADE,HIGRADE",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://nces.ed.gov.

