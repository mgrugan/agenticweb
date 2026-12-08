# USA National Phenology Network

Look up plant and animal species tracked for seasonal timing and the observation sites in a state.

- **Category:** science
- **Website:** https://docs.google.com/document/d/1yNjupricKOAXn6tY1sI7-EwkcfwdGUZ7lxYv7fcPjO8
- **API:** https://services.usanpn.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Species by ID

`science.us_national_phenolog_phenology.get` · `GET /npn_portal/species/getSpeciesById.json` · passed 3/3 live tests, ~104 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `species_id` | yes | integer | `3` |

Example:

```json
{
  "action": "science.us_national_phenolog_phenology.get",
  "inputs": {
    "species_id": 3
  }
}
```

### Observation sites in a state

`science.us_national_phenolog_phenology2.get` · `GET /npn_portal/stations/getAllStations.json` · passed 3/3 live tests, ~107 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `state_code` | yes | string | `"DE"` |

Example:

```json
{
  "action": "science.us_national_phenolog_phenology2.get",
  "inputs": {
    "state_code": "DE"
  }
}
```

## Site map

Crawled 1 page(s) on https://docs.google.com.

