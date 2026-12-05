# Federal Aviation Administration/ATO/ System Operations Security

Public records and map data published by Federal Aviation Administration/ATO/ System Operations Security in the United States: Pending National Security UAS Flight Restrictions, Part Time National Security UAS Flight Restrictions, National Security UAS Flight Restrictions.

- **Category:** government
- **Website:** https://services6.arcgis.com/ssFJjBXIUyZDrSYZ/arcgis/rest/services
- **API:** https://services6.arcgis.com/ssFJjBXIUyZDrSYZ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Federal Aviation Administration/ATO/ …

`government.usgis_federal_aviati_services.list` · `GET /services` · passed 3/3 live tests, ~179 ms

List the map data services published by Federal Aviation Administration/ATO/ System Operations Security

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_federal_aviati_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Pending National Security UAS Flight Restrictions (Federal Aviation Administr…

`government.usgis_federal_aviati_top1.get` · `GET /services/UAS_NSR_Pending/FeatureServer/0/query` · passed 3/3 live tests, ~66 ms

Pending National Security UAS Restrictions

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
  "action": "government.usgis_federal_aviati_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Part Time National Security UAS Flight Restrictions (Federal Aviation Adminis…

`government.usgis_federal_aviati_top2.get` · `GET /services/Part_Time_National_Security_UAS_Flight_Restrictions/FeatureServer/0/query` · passed 3/3 live tests, ~58 ms

Part Time National Security UAS Flight Restrictions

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
  "action": "government.usgis_federal_aviati_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### National Security UAS Flight Restrictions (Federal Aviation Administration/AT…

`government.usgis_federal_aviati_top3.get` · `GET /services/DoD_Mar_13/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

National Security UAS Flight Restrictions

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
  "action": "government.usgis_federal_aviati_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Federal Aviation Administration/ATO…

`government.usgis_federal_aviati_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

Get rows from any data layer published by Federal Aviation Administration/ATO/ System Operations Security

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"UAS_NSR_Pending"` |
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
  "action": "government.usgis_federal_aviati_rows.get",
  "inputs": {
    "service": "UAS_NSR_Pending",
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

