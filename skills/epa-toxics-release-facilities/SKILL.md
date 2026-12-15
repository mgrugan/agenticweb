# EPA Toxics Release Inventory Facilities

Find US industrial sites that must report toxic chemical releases to the Environmental Protection Agency, by state or by facility name, for environmental due diligence.

- **Category:** business
- **Website:** https://www.epa.gov/enviro/envirofacts-data-service-api
- **API:** https://data.epa.gov
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Reporting facilities in a state (first 10)

`business.epa_toxics_release_f_environment.get` · `GET /efservice/tri_facility/state_abbr/{state}/rows/0:9/JSON` · passed 3/3 live tests, ~1607 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `state` | yes | string | `"VT"` |

Example:

```json
{
  "action": "business.epa_toxics_release_f_environment.get",
  "inputs": {
    "state": "VT"
  }
}
```

### Reporting facilities whose name contains a word (first 10)

`business.epa_toxics_release_f_environment2.get` · `GET /efservice/tri_facility/facility_name/CONTAINING/{name}/rows/0:9/JSON` · passed 3/3 live tests, ~1222 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"TESLA"` |

Example:

```json
{
  "action": "business.epa_toxics_release_f_environment2.get",
  "inputs": {
    "name": "TESLA"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.epa.gov.
Forms found: 3 (3 search).

