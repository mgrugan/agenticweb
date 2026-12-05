# Division of Health Informatics

Public records and map data published by Division of Health Informatics in the United States: PA Counties, Vaccine Provider Information, Drug and Alcohol Treatment Facilities.

- **Category:** government
- **Website:** https://services1.arcgis.com/Nifc7wlHaBPig3Q3/arcgis/rest/services
- **API:** https://services1.arcgis.com/Nifc7wlHaBPig3Q3/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Division of Health Informatics

`government.usgis_division_of_he_services.list` · `GET /services` · passed 3/3 live tests, ~357 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_division_of_he_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Drug and Alcohol Treatment Facilities (Division of Health Informatics)

`government.usgis_division_of_he_top3.get` · `GET /services/Drug_and_Alcohol_Treatment/FeatureServer/0/query` · passed 3/3 live tests, ~37 ms

The Drug and Alcohol Treatments layer was developed to show the geospatial location of drug and alcohol treatment facilities in Pennsylvania. It can be used in various emergency and health related maps.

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
  "action": "government.usgis_division_of_he_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/PA_Counties/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Vaccine_Provider_Information/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

