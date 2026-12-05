# City of Lakewood GIS & City of Lakewood Property Management

Public records and map data published by City of Lakewood GIS & City of Lakewood Property Management in the United States: City of Lakewood Boundary (Feature Layer), Lakewood Parks.

- **Category:** government
- **Website:** https://maps.lakewoodco.gov/server/rest/services
- **API:** https://maps.lakewoodco.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Lakewood GIS & City of Lakewo…

`government.usgis_maps_lakewoodc_services.list` · `GET /services` · passed 3/3 live tests, ~84 ms

List the map data services published by City of Lakewood GIS & City of Lakewood Property Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_lakewoodc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City of Lakewood Boundary (Feature Layer) (City of Lakewood GIS & City of Lak…

`government.usgis_maps_lakewoodc_top1.get` · `GET /services/CW/Lakewood_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~127 ms

The City of Lakewood Boundary feature layer outlines the official city limits of Lakewood, Colorado. This boundary defines where city services, zoning, and jurisdictional responsibilities apply. It is used across many departments to support planning, permitting, public safety, and community services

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
  "action": "government.usgis_maps_lakewoodc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Lakewood Parks (City of Lakewood GIS & City of Lakewood Property Management)

`government.usgis_maps_lakewoodc_top2.get` · `GET /services/CR/Lakewood_Parks/MapServer/0/query` · passed 3/3 live tests, ~877 ms

Lakewood park boundaries and related recreation attributes used for park and trail mapping.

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
  "action": "government.usgis_maps_lakewoodc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.lakewoodco.gov.

