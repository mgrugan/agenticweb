# NCES School Locations (United States)

Official US National Center for Education Statistics lists of public schools, private schools and colleges with names, addresses and NCES ids. Filter by state, city or name.

- **Category:** government
- **Website:** https://nces.ed.gov/programs/edge/Geographic/SchoolLocations
- **API:** https://services1.arcgis.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find US public schools by state, city or name

`government.nces_school_location_schools.get` · `GET /Ua5sjt3LWTPigjyD/arcgis/rest/services/Public_School_Locations_Current/FeatureServer/0/query` · passed 3/3 live tests, ~65 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"CITY='BOSTON' AND STATE='MA'"` |
| `outFields` | yes | string | `"NAME,STREET,CITY,STATE,ZIP,NCESSCH"` |
| `resultRecordCount` | yes | integer | `5` |
| `returnGeometry` | yes | boolean | `false` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.nces_school_location_schools.get",
  "inputs": {
    "where": "CITY='BOSTON' AND STATE='MA'",
    "outFields": "NAME,STREET,CITY,STATE,ZIP,NCESSCH",
    "resultRecordCount": 5,
    "returnGeometry": false,
    "f": "json"
  }
}
```

### Find US private schools by state, city or name

`government.nces_school_location_schools2.get` · `GET /Ua5sjt3LWTPigjyD/arcgis/rest/services/Private_School_Locations_Current/FeatureServer/0/query` · passed 3/3 live tests, ~154 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"STATE='VT'"` |
| `outFields` | yes | string | `"NAME,CITY,STATE"` |
| `resultRecordCount` | yes | integer | `5` |
| `returnGeometry` | yes | boolean | `false` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.nces_school_location_schools2.get",
  "inputs": {
    "where": "STATE='VT'",
    "outFields": "NAME,CITY,STATE",
    "resultRecordCount": 5,
    "returnGeometry": false,
    "f": "json"
  }
}
```

### Find US colleges and universities by state, city or name

`government.nces_school_location_colleges.get` · `GET /Ua5sjt3LWTPigjyD/arcgis/rest/services/Postsecondary_School_Locations_Current/FeatureServer/0/query` · passed 3/3 live tests, ~132 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"STATE='VT'"` |
| `outFields` | yes | string | `"NAME,CITY,STATE"` |
| `resultRecordCount` | yes | integer | `5` |
| `returnGeometry` | yes | boolean | `false` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.nces_school_location_colleges.get",
  "inputs": {
    "where": "STATE='VT'",
    "outFields": "NAME,CITY,STATE",
    "resultRecordCount": 5,
    "returnGeometry": false,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://nces.ed.gov.

