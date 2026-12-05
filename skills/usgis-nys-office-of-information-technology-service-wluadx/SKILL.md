# NYS Office of Information Technology Services GIS Program Office (GPO)

Public records and map data published by NYS Office of Information Technology Services GIS Program Office (GPO) in the United States: High Acres Landfill Gas Monitoring, City of Kingston, Catt County bound.

- **Category:** government
- **Website:** https://services6.arcgis.com/WLUaDXlM9e7NEAEl/arcgis/rest/services
- **API:** https://services6.arcgis.com/WLUaDXlM9e7NEAEl/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYS Office of Information Technology …

`government.usgis_nys_office_of_services.list` · `GET /services` · passed 3/3 live tests, ~220 ms

List the map data services published by NYS Office of Information Technology Services GIS Program Office (GPO)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nys_office_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### High Acres Landfill Gas Monitoring (NYS Office of Information Technology Serv…

`government.usgis_nys_office_of_top1.get` · `GET /services/High_Acres_Landfill_Gas_Monitoring/FeatureServer/0/query` · passed 3/3 live tests, ~239 ms

High Acres Landfill GW Measurements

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
  "action": "government.usgis_nys_office_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NYS Office of Information Technolog…

`government.usgis_nys_office_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~165 ms

Get rows from any data layer published by NYS Office of Information Technology Services GIS Program Office (GPO)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"High_Acres_Landfill_Gas_Monitoring"` |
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
  "action": "government.usgis_nys_office_of_rows.get",
  "inputs": {
    "service": "High_Acres_Landfill_Gas_Monitoring",
    "layer": 0,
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

- `/services/City_of_Kingston/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Catt_County_bound/FeatureServer/0/query`: failed live test: site returned an error

