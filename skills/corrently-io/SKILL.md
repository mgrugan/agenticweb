# Corrently.io

*Corrently - from italian corrente, which is energy* # Introduction The Corrently ecosystem gets maintained by [STROMDAO GmbH](https://www.stromdao.de/) to support green energy services for prosumers, grid operators, regulators, integrators or any other party with an emerging need of consensus drive

- **Category:** data
- **Website:** https://stromdao.de/kontakt
- **API:** https://api.corrently.io/v2.0
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Marketdata

`data.corrently_greenpowerindex_gr_nstromind.get` · `GET /gsi/marketdata` · passed 3/3 live tests, ~113 ms

Compatible to awattar (https://api.awattar.de/v1/marketdata) API interface but data comes from GreenPowerIndex instead of EPEXSpot.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `zip` | no | string |  |

Example:

```json
{
  "action": "data.corrently_greenpowerindex_gr_nstromind.get",
  "inputs": {}
}
```

### Prediction

`data.corrently_greenpowerindex_gr_nstromind2.get` · `GET /gsi/prediction` · passed 3/3 live tests, ~98 ms

Retrieval the GreenPowerIndex (GrünstromIndex) for a given city (by zipcode) in Germany.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `zip` | no | string |  |
| `key` | no | string |  |

Example:

```json
{
  "action": "data.corrently_greenpowerindex_gr_nstromind2.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://stromdao.de.
Forms found: 1 (0 search).
Publishes llms.txt.

## Not used

- `/wim/status`: housekeeping endpoint (health/version), not useful to people
- `/alternative/easee/lastSessions`: failed live test: HTTP 500
- `/alternative/ocpp/lastSessions`: failed live test: HTTP 500
- `/alternative/openmeter/activities`: failed live test: HTTP 500
- `/alternative/openmeter/meters`: failed live test: HTTP 500
- `/alternative/openmeter/readings`: failed live test: HTTP 500
- `/gsi/bestHour`: failed live test: HTTP 500
- `/gsi/dispatch`: failed live test: HTTP 404
- `/metering/reading`: failed live test: empty list

