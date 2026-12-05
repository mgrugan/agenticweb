# gis.peoriacounty.gov

Public records and map data published by gis.peoriacounty.gov in the United States: Narcan Administrations (public), Health Facilities (public).

- **Category:** government
- **Website:** https://gis.peoriacounty.gov/arcgis/rest/services
- **API:** https://gis.peoriacounty.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.peoriacounty.gov

`government.usgis_gis_peoriacoun_services.list` · `GET /services` · passed 3/3 live tests, ~45 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_peoriacoun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Narcan Administrations (public) (gis.peoriacounty.gov)

`government.usgis_gis_peoriacoun_top1.get` · `GET /services/OpioidAwarenessMaps/NarcanAdministrations_public/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

Narcan administrations used to treat opioid overdose during an emergency incident.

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
  "action": "government.usgis_gis_peoriacoun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Health Facilities (public) (gis.peoriacounty.gov)

`government.usgis_gis_peoriacoun_top2.get` · `GET /services/OpioidAwarenessMaps/HealthFacilities_public/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

A public view of drug treatment, mental health, homelessness, and other health and human services facilities.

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
  "action": "government.usgis_gis_peoriacoun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.peoriacounty.gov.

