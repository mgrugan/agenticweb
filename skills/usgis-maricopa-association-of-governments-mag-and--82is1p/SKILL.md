# Maricopa Association of Governments (MAG) and the MAG member agencies.

Public records and map data published by Maricopa Association of Governments (MAG) and the MAG member agencies. in the United States: Active and Planned Residential Developments 2026, AZ Select Cities and Zoning Self Storage WFL1, InteractiveHospitalMedicalFacilities WFL1.

- **Category:** government
- **Website:** https://services2.arcgis.com/82iS1Pc7dgs3LFZv/arcgis/rest/services
- **API:** https://services2.arcgis.com/82iS1Pc7dgs3LFZv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Maricopa Association of Governments (…

`government.usgis_maricopa_assoc_services.list` · `GET /services` · passed 3/3 live tests, ~6592 ms

List the map data services published by Maricopa Association of Governments (MAG) and the MAG member agencies.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maricopa_assoc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Active and Planned Residential Developments 2026 (Maricopa Association of Gov…

`government.usgis_maricopa_assoc_top1.get` · `GET /services/Active_and_Planned_Residential_Developments_2026/FeatureServer/0/query` · passed 3/3 live tests, ~163 ms

These data represent known development projects in Maricopa and Pinal Counties, Arizona.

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
  "action": "government.usgis_maricopa_assoc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AZ Select Cities and Zoning Self Storage WFL1 (Maricopa Association of Govern…

`government.usgis_maricopa_assoc_top2.get` · `GET /services/AZ_Select_Cities_and_Zoning_Self_Storage_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~58 ms

AZ Select Cities and Zoning Self Storage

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
  "action": "government.usgis_maricopa_assoc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### InteractiveHospitalMedicalFacilities WFL1 (Maricopa Association of Government…

`government.usgis_maricopa_assoc_top3.get` · `GET /services/InteractiveHospitalMedicalFacilities_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

Maricopa County Medical Facilities and Hospitals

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
  "action": "government.usgis_maricopa_assoc_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Maricopa Association of Governments…

`government.usgis_maricopa_assoc_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~16 ms

Get rows from any data layer published by Maricopa Association of Governments (MAG) and the MAG member agencies.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Active_and_Planned_Residential_Developments_2026"` |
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
  "action": "government.usgis_maricopa_assoc_rows.get",
  "inputs": {
    "service": "Active_and_Planned_Residential_Developments_2026",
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

