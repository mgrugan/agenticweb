# University of Rhode Island Biocontrol Lab

Public records and map data published by University of Rhode Island Biocontrol Lab in the United States: COI2 0 20200113 100MSA, Species Matrix, Gahanna Map 11.

- **Category:** government
- **Website:** https://services6.arcgis.com/tuxY7TQIaDhLWARO/arcgis/rest/services
- **API:** https://services6.arcgis.com/tuxY7TQIaDhLWARO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### COI2 0 20200113 100MSA (University of Rhode Island Biocontrol Lab)

`government.usgis_university_of_top1.get` · `GET /services/COI2_0_20200113_100MSA/FeatureServer/1/query` · passed 3/3 live tests, ~77 ms

This map displays Child Opportunity Index categories by census tract.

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
  "action": "government.usgis_university_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Gahanna Map 11 (University of Rhode Island Biocontrol Lab)

`government.usgis_university_of_top3.get` · `GET /services/Gahanna_Map_11/FeatureServer/0/query` · passed 3/3 live tests, ~62 ms

Gahanna Map_11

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
  "action": "government.usgis_university_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by University of Rhode Island Biocontr…

`government.usgis_university_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

Get rows from any data layer published by University of Rhode Island Biocontrol Lab

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"COI2_0_20200113_100MSA"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_university_of_rows.get",
  "inputs": {
    "service": "COI2_0_20200113_100MSA",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services`: failed live test: response exceeds 1000000 bytes
- `/services/Species_Matrix/FeatureServer/0/query`: failed live test: site returned an error

