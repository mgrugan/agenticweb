# ODOT Office of Technical Services

Public records and map data published by ODOT Office of Technical Services in the United States: Storymap Data gdb, ODOT Locator App Assets, ODOT Truck Parking.

- **Category:** government
- **Website:** https://services1.arcgis.com/1AlElnGrgBM62OSj/arcgis/rest/services
- **API:** https://services1.arcgis.com/1AlElnGrgBM62OSj/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ODOT Office of Technical Services

`government.usgis_odot_office_of_services.list` · `GET /services` · passed 3/3 live tests, ~414 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_odot_office_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ODOT Locator App Assets (ODOT Office of Technical Services)

`government.usgis_odot_office_of_top2.get` · `GET /services/ODOT_Locator_App_Assets/FeatureServer/1/query` · passed 3/3 live tests, ~143 ms

ODOT Locator App Assets, published by ODOT Office of Technical Services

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
  "action": "government.usgis_odot_office_of_top2.get",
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

- `/services/Storymap_Data_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/ODOT_Truck_Parking/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

