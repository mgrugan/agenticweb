# IHS Office of Public Health

Public records and map data published by IHS Office of Public Health in the United States: Veterans Health Administration Medical Facilities, ITU Health Facilities for IHS Find Health Care, 2023 Federally Recognized Indian Lands.

- **Category:** government
- **Website:** https://services2.arcgis.com/VFLAJVozK0rtzQmT/arcgis/rest/services
- **API:** https://services2.arcgis.com/VFLAJVozK0rtzQmT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by IHS Office of Public Health

`government.usgis_ihs_office_of_services.list` · `GET /services` · passed 3/3 live tests, ~343 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ihs_office_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Veterans Health Administration Medical Facilities (IHS Office of Public Health)

`government.usgis_ihs_office_of_top1.get` · `GET /services/Veterans_Health_Administration_Medical_Facilities/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

The Department of Veterans Affairs (VA) provides healthcare services to its veterans across the USA including territories and possessions. Healthcare services are delivered through 18 geographically divided administrative areas called Veterans Integrated Services Networks (VISN). Each VISN contains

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
  "action": "government.usgis_ihs_office_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ITU Health Facilities for IHS Find Health Care (IHS Office of Public Health)

`government.usgis_ihs_office_of_top2.get` · `GET /services/ITU_Health_Facilities_View/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

A hosted view of Indian Health Service, Tribal, and Urban Indian health facilities across Indian Country. It includes facility locations, contact details, governance information, and service indicators for public health reference and planning.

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
  "action": "government.usgis_ihs_office_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 2023 Federally Recognized Indian Lands (IHS Office of Public Health)

`government.usgis_ihs_office_of_top3.get` · `GET /services/2023_Federally_Recognized_Indian_Lands/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

A vector tile layer containing 2023 legal and statistical American Indian and Alaska entities or land areas created and published by the US Census Bureau. The legal entities consist of federally recognized American Indian Reservations, Off-Reservation Trust Lands and On-Reservation Trust Lands. The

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
  "action": "government.usgis_ihs_office_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by IHS Office of Public Health

`government.usgis_ihs_office_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Veterans_Health_Administration_Medical_Facilities"` |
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
  "action": "government.usgis_ihs_office_of_rows.get",
  "inputs": {
    "service": "Veterans_Health_Administration_Medical_Facilities",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

