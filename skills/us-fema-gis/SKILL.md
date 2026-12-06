# FEMA GIS: Disaster Recovery Centers

Look up FEMA Disaster Recovery Center locations, the disaster they served and their opening dates.

- **Category:** government
- **Website:** https://gis.fema.gov/arcgis/rest/services/FEMA/DRC/MapServer
- **API:** https://gis.fema.gov
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Past Disaster Recovery Center locations

`government.us_fema_gis_fema.get` · `GET /arcgis/rest/services/FEMA/DRC/MapServer/1/query` · passed 3/3 live tests, ~419 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"state='FL'"` |
| `outFields` | yes | string | `"drc_name,primary_disaster,city,county_parish,state,zip,actual_open_date,close_date"` |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `3` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_fema_gis_fema.get",
  "inputs": {
    "where": "state='FL'",
    "outFields": "drc_name,primary_disaster,city,county_parish,state,zip,actual_open_date,close_date",
    "returnGeometry": false,
    "resultRecordCount": 3,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://gis.fema.gov.
Forms found: 2 (0 search).

