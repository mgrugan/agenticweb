# UK Flood Warnings

Live flood warnings and river levels in England from the Environment Agency: is a flood warning in force near me, and how high is the river right now.

- **Category:** government
- **Website:** https://environment.data.gov.uk/flood-monitoring/doc/reference
- **API:** https://environment.data.gov.uk
- **robots.txt:** 11 rules apply
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find river level monitoring stations in a town

`government.uk_flood_warnings_rivers.list` · `GET /flood-monitoring/id/stations` · passed 3/3 live tests, ~1116 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `town` | yes | string | `"York"` |
| `parameter` | no | string |  |
| `_limit` | no | integer |  |

Example:

```json
{
  "action": "government.uk_flood_warnings_rivers.list",
  "inputs": {
    "town": "York"
  }
}
```

### Latest readings (e.g. river level) for a monitoring station

`government.uk_flood_warnings_rivers2.list` · `GET /flood-monitoring/id/measures` · passed 3/3 live tests, ~3515 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `stationReference` | yes | string | `"L2404"` |

Example:

```json
{
  "action": "government.uk_flood_warnings_rivers2.list",
  "inputs": {
    "stationReference": "L2404"
  }
}
```

## Site map

Crawled 3 page(s) on https://environment.data.gov.uk.
Forms found: 2 (1 search).

## Not used

- `/flood-monitoring/id/floods`: failed live test: HTTP 400

