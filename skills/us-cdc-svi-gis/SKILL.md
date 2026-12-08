# CDC Social Vulnerability Index (GIS service)

Get CDC/ATSDR Social Vulnerability Index figures for US counties: population, poverty, housing and vulnerability rankings.

- **Category:** health
- **Website:** https://www.atsdr.cdc.gov/place-health/php/svi/
- **API:** https://onemap.cdc.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### County-level SVI 2022 records

`health.us_cdc_svi_gis_svi.get` · `GET /OneMapServices/rest/services/SVI/CDC_ATSDR_Social_Vulnerability_Index_2022_USA/FeatureServer/1/query` · passed 3/3 live tests, ~158 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"ST_ABBR='DE'"` |
| `outFields` | yes | string | `"FIPS,COUNTY,ST_ABBR,E_TOTPOP,E_POV150,E_UNEMP,RPL_THEMES"` |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `3` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "health.us_cdc_svi_gis_svi.get",
  "inputs": {
    "where": "ST_ABBR='DE'",
    "outFields": "FIPS,COUNTY,ST_ABBR,E_TOTPOP,E_POV150,E_UNEMP,RPL_THEMES",
    "returnGeometry": false,
    "resultRecordCount": 3,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.atsdr.cdc.gov.
Forms found: 9 (9 search).

