# County of Mecklenburg North Carolina

Public records and map data published by County of Mecklenburg North Carolina in the United States: Minnesota State Parks, New Clinic Locations WFL1, New Clinic Sites WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/7EzQnrfw48ewO24q/arcgis/rest/services
- **API:** https://services1.arcgis.com/7EzQnrfw48ewO24q/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by County of Mecklenburg North Carolina

`government.usgis_county_of_meck_services.list` · `GET /services` · passed 3/3 live tests, ~524 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_county_of_meck_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Minnesota State Parks (County of Mecklenburg North Carolina)

`government.usgis_county_of_meck_top1.get` · `GET /services/Minnesota_State_Parks/FeatureServer/0/query` · passed 3/3 live tests, ~204 ms

Locations of Minnesota State Parks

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
  "action": "government.usgis_county_of_meck_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### New Clinic Locations WFL1 (County of Mecklenburg North Carolina)

`government.usgis_county_of_meck_top2.get` · `GET /services/New_Clinic_Locations_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~121 ms

This Map was used in the Esri Sharpen Your GIS Skills Seminar Series to locate Flu Vaccination Clinics (Public Health) using Location-Allocation analysis.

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
  "action": "government.usgis_county_of_meck_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### New Clinic Sites WFL1 (County of Mecklenburg North Carolina)

`government.usgis_county_of_meck_top3.get` · `GET /services/New_Clinic_Sites_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

This Map was used in the Esri Sharpen Your GIS Skills Seminar Series to locate Flu Vaccination Clinics (Public Health) using Location-Allocation analysis.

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
  "action": "government.usgis_county_of_meck_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by County of Mecklenburg North Carolina

`government.usgis_county_of_meck_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~103 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Minnesota_State_Parks"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_county_of_meck_rows.get",
  "inputs": {
    "service": "Minnesota_State_Parks",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

