# UK Police Data

Street-level crime and local policing data for England, Wales and Northern Ireland: what crimes were reported near a point, and which neighbourhood team covers it.

- **Category:** government
- **Website:** https://data.police.uk/docs/
- **API:** https://data.police.uk
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### The latest month crime data is available for

`government.uk_police_crime_crime.get` · `GET /api/crime-last-updated` · passed 3/3 live tests, ~270 ms

Example:

```json
{
  "action": "government.uk_police_crime_crime.get",
  "inputs": {}
}
```

### Find the police force and neighbourhood for a point

`government.uk_police_crime_neighbourhood.search` · `GET /api/locate-neighbourhood` · passed 3/3 live tests, ~353 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"51.500617,-0.124629"` |

Example:

```json
{
  "action": "government.uk_police_crime_neighbourhood.search",
  "inputs": {
    "q": "51.500617,-0.124629"
  }
}
```

### Crimes reported at the nearest location to a point in a given month

`government.uk_police_crime_crime2.get` · `GET /api/crimes-at-location` · passed 3/3 live tests, ~371 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lat` | yes | number | `51.500617` |
| `lng` | yes | number | `-0.124629` |
| `date` | no | string |  |

Example:

```json
{
  "action": "government.uk_police_crime_crime2.get",
  "inputs": {
    "lat": 51.500617,
    "lng": -0.124629
  }
}
```

## Site map

Crawled 3 page(s) on https://data.police.uk.
Forms found: 1 (0 search).

