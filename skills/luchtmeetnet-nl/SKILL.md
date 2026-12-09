# Luchtmeetnet (Netherlands air quality)

Dutch air quality monitoring network: list stations, read a station's location and what it measures, and list the measured pollutants.

- **Category:** science
- **Website:** https://api-docs.luchtmeetnet.nl/
- **API:** https://api.luchtmeetnet.nl
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List air quality stations

`science.luchtmeetnet_nl_air_quality.list` · `GET /open_api/stations` · passed 3/3 live tests, ~361 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | no | integer |  |

Example:

```json
{
  "action": "science.luchtmeetnet_nl_air_quality.list",
  "inputs": {}
}
```

### List measured pollutants

`science.luchtmeetnet_nl_air_quality2.list` · `GET /open_api/components` · passed 3/3 live tests, ~233 ms

Example:

```json
{
  "action": "science.luchtmeetnet_nl_air_quality2.list",
  "inputs": {}
}
```

### Get one station's details

`science.luchtmeetnet_nl_air_quality.get` · `GET /open_api/stations/{number}` · passed 3/3 live tests, ~252 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `number` | yes | string | `"NL01485"` |

Example:

```json
{
  "action": "science.luchtmeetnet_nl_air_quality.get",
  "inputs": {
    "number": "NL01485"
  }
}
```

## Site map

Crawled 1 page(s) on https://api-docs.luchtmeetnet.nl.

