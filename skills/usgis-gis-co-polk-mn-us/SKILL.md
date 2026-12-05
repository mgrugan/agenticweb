# gis.co.polk.mn.us

Public records and map data published by gis.co.polk.mn.us in the United States: Emergency Response Facilities, Tax Foreclosures.

- **Category:** government
- **Website:** https://gis.co.polk.mn.us/arcgis/rest/services
- **API:** https://gis.co.polk.mn.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.co.polk.mn.us

`government.usgis_gis_polk_mn_us_services.list` · `GET /services` · passed 3/3 live tests, ~422 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_polk_mn_us_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Emergency Response Facilities (gis.co.polk.mn.us)

`government.usgis_gis_polk_mn_us_top1.get` · `GET /services/Emergency_Management/EmergencyResponseFacilities/FeatureServer/0/query` · passed 3/3 live tests, ~735 ms

Facilities used to respond to emergency incidents.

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
  "action": "government.usgis_gis_polk_mn_us_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tax Foreclosures (gis.co.polk.mn.us)

`government.usgis_gis_polk_mn_us_top2.get` · `GET /services/Assessor/TaxForeclosures/FeatureServer/0/query` · passed 3/3 live tests, ~419 ms

Delinquent properties subject to potential land sale.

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
  "action": "government.usgis_gis_polk_mn_us_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.co.polk.mn.us.

