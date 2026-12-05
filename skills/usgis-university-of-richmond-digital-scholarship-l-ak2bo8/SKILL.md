# University of Richmond - Digital Scholarship Lab

Public records and map data published by University of Richmond - Digital Scholarship Lab in the United States: Mapping Inequality Redlining Areas, US Mexico Border Map WFL1, HOLC Redlining Polygons.

- **Category:** government
- **Website:** https://services.arcgis.com/ak2bo87wLfUpMrt1/arcgis/rest/services
- **API:** https://services.arcgis.com/ak2bo87wLfUpMrt1/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by University of Richmond - Digital Scho…

`government.usgis_university_of_services.list` · `GET /services` · passed 3/3 live tests, ~3602 ms

List the map data services published by University of Richmond - Digital Scholarship Lab

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_university_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### US Mexico Border Map WFL1 (University of Richmond - Digital Scholarship Lab)

`government.usgis_university_of_top2.get` · `GET /services/US_Mexico_Border_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

This is a web map showing migrant deaths along the US_Mexico border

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
  "action": "government.usgis_university_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/MappingInequalityRedliningAreas_231211/FeatureServer/0/query`: failed live test: site returned an error
- `/services/HOLC_Redlining_Polygons/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

