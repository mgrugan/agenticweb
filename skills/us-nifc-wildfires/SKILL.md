# NIFC Wildland Fire Incidents

Current US wildfires and this year's fire perimeters from the National Interagency Fire Center.

- **Category:** weather
- **Website:** https://data-nifc.opendata.arcgis.com/
- **API:** https://services3.arcgis.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Active wildfire incidents

`weather.us_nifc_wildfires_wildfire.get` · `GET /T4QMspbfLg3qTGWY/arcgis/rest/services/WFIGS_Incident_Locations_Current/FeatureServer/0/query` · passed 3/3 live tests, ~134 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"POOState='US-CA'"` |
| `outFields` | yes | string | `"IncidentName,IncidentSize,PercentContained,FireDiscoveryDateTime"` |
| `resultRecordCount` | yes | integer | `5` |
| `returnGeometry` | yes | string | `"false"` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "weather.us_nifc_wildfires_wildfire.get",
  "inputs": {
    "where": "POOState='US-CA'",
    "outFields": "IncidentName,IncidentSize,PercentContained,FireDiscoveryDateTime",
    "resultRecordCount": 5,
    "returnGeometry": "false",
    "f": "json"
  }
}
```

### Fire perimeters recorded this year

`weather.us_nifc_wildfires_wildfire2.get` · `GET /T4QMspbfLg3qTGWY/arcgis/rest/services/WFIGS_Interagency_Perimeters_YearToDate/FeatureServer/0/query` · passed 3/3 live tests, ~570 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"attr_POOState='US-CA'"` |
| `outFields` | yes | string | `"poly_IncidentName,poly_GISAcres"` |
| `resultRecordCount` | yes | integer | `5` |
| `returnGeometry` | yes | string | `"false"` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "weather.us_nifc_wildfires_wildfire2.get",
  "inputs": {
    "where": "attr_POOState='US-CA'",
    "outFields": "poly_IncidentName,poly_GISAcres",
    "resultRecordCount": 5,
    "returnGeometry": "false",
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://data-nifc.opendata.arcgis.com.

