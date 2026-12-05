# Washington State Department of Natural Resources

Public records and map data published by Washington State Department of Natural Resources in the United States: WA County Boundaries, WA DNR Managed Land Parcels, Washington Large Fires 1973-2025.

- **Category:** government
- **Website:** https://gis.dnr.wa.gov/site3/rest/services
- **API:** https://gis.dnr.wa.gov/site3/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington State Department of Natura…

`government.usgis_gis_dnr_wa_services.list` · `GET /services` · passed 3/3 live tests, ~202 ms

List the map data services published by Washington State Department of Natural Resources

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_dnr_wa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WA County Boundaries (Washington State Department of Natural Resources)

`government.usgis_gis_dnr_wa_top1.get` · `GET /services/Public_Boundaries/WADNR_PUBLIC_Cadastre_OpenData/FeatureServer/0/query` · passed 3/3 live tests, ~174 ms

WA County Boundaries, published by Washington State Department of Natural Resources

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
  "action": "government.usgis_gis_dnr_wa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WA DNR Managed Land Parcels (Washington State Department of Natural Resources)

`government.usgis_gis_dnr_wa_top2.get` · `GET /services/Public_Boundaries/WADNR_PUBLIC_Cadastre_OpenData/MapServer/0/query` · passed 3/3 live tests, ~136 ms

WA DNR Managed Land Parcels, published by Washington State Department of Natural Resources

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
  "action": "government.usgis_gis_dnr_wa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Washington Large Fires 1973-2025 (Washington State Department of Natural Reso…

`government.usgis_gis_dnr_wa_top3.get` · `GET /services/Public_Wildfire/WADNR_PUBLIC_WD_WildFire_Data/MapServer/0/query` · passed 3/3 live tests, ~132 ms

This data set was created to achieve consistent data, throughout Oregon and Washington for management, planning or analysis involving large fire history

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
  "action": "government.usgis_gis_dnr_wa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.dnr.wa.gov.

