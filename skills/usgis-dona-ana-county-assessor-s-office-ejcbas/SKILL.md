# Dona Ana County Assessor's Office

Public records and map data published by Dona Ana County Assessor's Office in the United States: Accommodations, DAC Parcel, Elevate Las Cruces Data.

- **Category:** government
- **Website:** https://services1.arcgis.com/ejcbAsQEUUGWEyzb/arcgis/rest/services
- **API:** https://services1.arcgis.com/ejcbAsQEUUGWEyzb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Dona Ana County Assessor's Office

`government.usgis_dona_ana_count_services.list` · `GET /services` · passed 3/3 live tests, ~260 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dona_ana_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Accommodations (Dona Ana County Assessor's Office)

`government.usgis_dona_ana_count_top1.get` · `GET /services/Accomodations/FeatureServer/10/query` · passed 3/3 live tests, ~141 ms

Visit Las Cruces Accommodations view. Categories are Bed & Breakfast, Campground & RV Parks, and Hotels.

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
  "action": "government.usgis_dona_ana_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Dona Ana County Assessor's Office

`government.usgis_dona_ana_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~54 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Accomodations"` |
| `layer` | yes | integer | `10` |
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
  "action": "government.usgis_dona_ana_count_rows.get",
  "inputs": {
    "service": "Accomodations",
    "layer": 10,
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

- `/services/DAC_Parcel/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Elevate_Las_Cruces_Data/FeatureServer/0/query`: failed live test: site returned an error

