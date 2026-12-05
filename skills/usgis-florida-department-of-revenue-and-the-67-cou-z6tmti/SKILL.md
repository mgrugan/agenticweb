# Florida Department of Revenue and the 67 - County Property Appraisers.

Public records and map data published by Florida Department of Revenue and the 67 - County Property Appraisers. in the United States: Coastal Range Monument Locations, INBS Zones, County AL.

- **Category:** government
- **Website:** https://services2.arcgis.com/z6TmTIyYXEYhuNM0/arcgis/rest/services
- **API:** https://services2.arcgis.com/z6TmTIyYXEYhuNM0/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Florida Department of Revenue and the…

`government.usgis_florida_depart_services.list` · `GET /services` · passed 3/3 live tests, ~3347 ms

List the map data services published by Florida Department of Revenue and the 67 - County Property Appraisers.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_florida_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### INBS Zones (Florida Department of Revenue and the 67 - County Property Apprai…

`government.usgis_florida_depart_top2.get` · `GET /services/INBS_Zones_Poly/FeatureServer/1/query` · passed 3/3 live tests, ~118 ms

This data set contains INBS zones around Florida. A 200 m buffer was created to capture locations where the shorelines change over time.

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
  "action": "government.usgis_florida_depart_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County AL (Florida Department of Revenue and the 67 - County Property Apprais…

`government.usgis_florida_depart_top3.get` · `GET /services/County_AL/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

County_AL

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
  "action": "government.usgis_florida_depart_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Coastal_Range_Monument_Locations/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

