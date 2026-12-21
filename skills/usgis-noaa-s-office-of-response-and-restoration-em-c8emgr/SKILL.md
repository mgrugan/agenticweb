# NOAA's Office of Response and Restoration/Emergency Response Division

Public records and map data published by NOAA's Office of Response and Restoration/Emergency Response Division in the United States: NCRMP Prod gdb, S7CA v2 WebApp Data Package 20191030, Florida Keys National Marine Sanctuary - Spatial Alternatives GIS data.

- **Category:** government
- **Website:** https://services2.arcgis.com/C8EMgrsFcRFL6LrL/arcgis/rest/services
- **API:** https://services2.arcgis.com/C8EMgrsFcRFL6LrL/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NOAA's Office of Response and Restora…

`government.usgis_noaa_s_office_services.list` · `GET /services` · passed 3/3 live tests, ~12534 ms

List the map data services published by NOAA's Office of Response and Restoration/Emergency Response Division

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_noaa_s_office_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### S7CA v2 WebApp Data Package 20191030 (NOAA's Office of Response and Restorati…

`government.usgis_noaa_s_office_top2.get` · `GET /services/S7CA_v2_WebApp_Data_Package_20191030/FeatureServer/0/query` · passed 3/3 live tests, ~62 ms

These Section 7 Consultation Area data are intended to aid Federal action agencies during their S7 responsibilities under the Endangered Species Act (ESA) and with their determination whether activities authorized, funded, or carried out by a Federal agency may affect species listed by NOAA Fisherie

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
  "action": "government.usgis_noaa_s_office_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Florida Keys National Marine Sanctuary - Spatial Alternatives GIS data (NOAA'…

`government.usgis_noaa_s_office_top3.get` · `GET /services/FKNMS_final/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

Spatial alternatives boundary data for the Florida Keys National Marine Sanctuary Restoration Blueprint's Draft Environmental Impact Statement.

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
  "action": "government.usgis_noaa_s_office_top3.get",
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

- `/services/NCRMP_Prod_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

