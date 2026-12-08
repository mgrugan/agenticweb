# Snohomish County, Washington Sales and Parcels

Snohomish County assessor data: recent sales with price and transfer date, and parcels with market land and improvement value, tax code area and owner.

- **Category:** government
- **Website:** https://snohomish-county-open-data-portal-snoco-gis.hub.arcgis.com/
- **API:** https://gis.snoco.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Recent sales for a parcel

`government.us_snohomish_county_property_sales.get` · `GET /host/rest/services/Hosted/CADASTRAL__recent_sales/FeatureServer/0/query` · passed 3/3 live tests, ~248 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"parcel_id='32051800401600'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_snohomish_county_property_sales.get",
  "inputs": {
    "where": "parcel_id='32051800401600'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Find Snohomish County parcels

`government.us_snohomish_county_property_tax.get` · `GET /host/rest/services/Hosted/CADASTRAL__parcels/FeatureServer/0/query` · passed 3/3 live tests, ~240 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"parcel_id='32051800401600'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_snohomish_county_property_tax.get",
  "inputs": {
    "where": "parcel_id='32051800401600'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://snohomish-county-open-data-portal-snoco-gis.hub.arcgis.com.

