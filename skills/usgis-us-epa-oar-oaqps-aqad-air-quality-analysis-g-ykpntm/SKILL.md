# US EPA/OAR/OAQPS/AQAD/Air Quality Analysis Group

Public records and map data published by US EPA/OAR/OAQPS/AQAD/Air Quality Analysis Group in the United States: ozone 8hr 2008std naa shapefile, Vegetation Wetlands NWI.

- **Category:** government
- **Website:** https://services.arcgis.com/ykpntM6e3tHvzKRJ/arcgis/rest/services
- **API:** https://services.arcgis.com/ykpntM6e3tHvzKRJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by US EPA/OAR/OAQPS/AQAD/Air Quality Ana…

`government.usgis_us_epa_oar_oaq_services.list` · `GET /services` · passed 3/3 live tests, ~2106 ms

List the map data services published by US EPA/OAR/OAQPS/AQAD/Air Quality Analysis Group

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_us_epa_oar_oaq_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Vegetation Wetlands NWI (US EPA/OAR/OAQPS/AQAD/Air Quality Analysis Group)

`government.usgis_us_epa_oar_oaq_top2.get` · `GET /services/Vegetation_Wetlands_NWI/FeatureServer/0/query` · passed 3/3 live tests, ~59 ms

The present goal of the Service is to provide the citizens of the United States and its Trust Territories with current geospatially referenced information on the status, extent, characteristics and functions of wetlands, riparian, deepwater and related aquatic habitats in priority areas to promote t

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
  "action": "government.usgis_us_epa_oar_oaq_top2.get",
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

- `/services/ozone_8hr_2008std_naa_shapefile/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

