# Colorado Public Parcels and Tax Districts

Colorado's statewide public parcel file (owner, address, sale price, appraised and assessed value) and Department of Local Affairs mill levies and revenue by local government.

- **Category:** government
- **Website:** https://geodata.colorado.gov/
- **API:** https://gis.colorado.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Colorado parcels

`government.us_colorado_parcels_property_tax.get` · `GET /public/rest/services/Address_and_Parcel/Colorado_Public_Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~1196 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"parcel_id='0171901104005'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_colorado_parcels_property_tax.get",
  "inputs": {
    "where": "parcel_id='0171901104005'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mill levies and revenue of local governments in a county (2024)

`government.us_colorado_parcels_property_tax2.get` · `GET /public/rest/services/DOLA/Archived_Tax_District_Data/MapServer/0/query` · passed 3/3 live tests, ~612 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"County='Douglas'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_colorado_parcels_property_tax2.get",
  "inputs": {
    "where": "County='Douglas'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://geodata.colorado.gov.

