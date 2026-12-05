# Washington DC Business Registrations and Property Tax

District of Columbia records: corporate registrations, liquor licences, real property assessments and owners, recorded sales and the property tax rate table.

- **Category:** government
- **Website:** https://opendata.dc.gov/
- **API:** https://maps2.dcgis.dc.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find DC corporate registrations

`government.us_dc_business_and_p_companies.get` · `GET /dcgis/rest/services/DCGIS_DATA/Business_Licensing_and_Grants_WebMercator/MapServer/0/query` · passed 3/3 live tests, ~441 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"FILE_NUMBER='910145'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_dc_business_and_p_companies.get",
  "inputs": {
    "where": "FILE_NUMBER='910145'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Find DC liquor licences

`government.us_dc_business_and_p_licences.get` · `GET /dcgis/rest/services/DCGIS_DATA/Business_Licensing_and_Grants_WebMercator/MapServer/5/query` · passed 3/3 live tests, ~92 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"LICENSE='22LAP-00000-01304'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_dc_business_and_p_licences.get",
  "inputs": {
    "where": "LICENSE='22LAP-00000-01304'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DC real property assessment and owner by square-suffix-lot

`government.us_dc_business_and_p_property_tax.get` · `GET /dcgis/rest/services/DCGIS_DATA/Property_and_Land_WebMercator/MapServer/53/query` · passed 3/3 live tests, ~96 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"SSL='PI0000610003'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_dc_business_and_p_property_tax.get",
  "inputs": {
    "where": "SSL='PI0000610003'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DC recorded property sales

`government.us_dc_business_and_p_property_sales.get` · `GET /dcgis/rest/services/DCGIS_DATA/Property_and_Land_WebMercator/MapServer/57/query` · passed 3/3 live tests, ~406 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"SSL='0014    2153'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_dc_business_and_p_property_sales.get",
  "inputs": {
    "where": "SSL='0014    2153'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DC real property tax rates by class

`government.us_dc_business_and_p_property_tax2.get` · `GET /dcgis/rest/services/DCGIS_DATA/Property_and_Land_WebMercator/MapServer/64/query` · passed 3/3 live tests, ~102 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"TAX_TYPE_CODE='1A'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `50` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_dc_business_and_p_property_tax2.get",
  "inputs": {
    "where": "TAX_TYPE_CODE='1A'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 50,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://opendata.dc.gov.

