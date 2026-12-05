# Bureau of Land Management GIS: Offices

List Bureau of Land Management state, district and field offices.

- **Category:** government
- **Website:** https://gis.blm.gov/arcgis/rest/services/admin_boundaries
- **API:** https://gis.blm.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### BLM offices

`government.us_blm_offices_gis_public_lands.get` · `GET /arcgis/rest/services/admin_boundaries/BLM_Natl_AdminUnit_Generalized/MapServer/0/query` · passed 3/3 live tests, ~1556 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"ADMIN_ST='NV'"` |
| `outFields` | yes | string | `"ADM_UNIT_CD,ADMU_NAME,BLM_ORG_TYPE,ADMIN_ST,City_Label"` |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `3` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_blm_offices_gis_public_lands.get",
  "inputs": {
    "where": "ADMIN_ST='NV'",
    "outFields": "ADM_UNIT_CD,ADMU_NAME,BLM_ORG_TYPE,ADMIN_ST,City_Label",
    "returnGeometry": false,
    "resultRecordCount": 3,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://gis.blm.gov.

