# Maryland Cannabis Administration

Public records and map data published by Maryland Cannabis Administration in the United States: MD COVID19 Testing Sites, MD COVID19 VaccinationByCounty, MD COVID 19 MDH Dashboard Feature Layer Counties.

- **Category:** government
- **Website:** https://services.arcgis.com/njFNhDsUCentVYJW/arcgis/rest/services
- **API:** https://services.arcgis.com/njFNhDsUCentVYJW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### MD COVID19 Testing Sites (Maryland Cannabis Administration)

`government.usgis_maryland_canna_top1.get` · `GET /services/MD_COVID19_Testing_Sites/FeatureServer/5/query` · passed 3/3 live tests, ~71 ms

A list of active COVID-19 testing sites in Maryland.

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
  "action": "government.usgis_maryland_canna_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MD COVID19 VaccinationByCounty (Maryland Cannabis Administration)

`government.usgis_maryland_canna_top2.get` · `GET /services/MD_COVID19_VaccinationByCounty/FeatureServer/0/query` · passed 3/3 live tests, ~53 ms

The percent of COVID-19 vaccinations by County among Maryland residents.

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
  "action": "government.usgis_maryland_canna_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MD COVID 19 MDH Dashboard Feature Layer Counties (Maryland Cannabis Administr…

`government.usgis_maryland_canna_top3.get` · `GET /services/MD_COVID_19_MDH_Dashboard_Feature_Layer_Counties/FeatureServer/0/query` · passed 3/3 live tests, ~50 ms

COVID-19 case and death counts by county in Maryland.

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
  "action": "government.usgis_maryland_canna_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Maryland Cannabis Administration

`government.usgis_maryland_canna_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~5 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MD_COVID19_Testing_Sites"` |
| `layer` | yes | integer | `5` |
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
  "action": "government.usgis_maryland_canna_rows.get",
  "inputs": {
    "service": "MD_COVID19_Testing_Sites",
    "layer": 5,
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

- `/services`: failed live test: response exceeds 1000000 bytes

