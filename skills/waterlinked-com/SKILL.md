# The Water Linked Underwater GPS

API for the Water Linked Underwater GPS. For more details: http://www.waterlinked.com Recommended approach for connecting to a Underwater GPS via the API is: - If "GET /api/" times out, the Underwater GPS is not running (on this IP address) - If "GET /api/" responds with 200 OK check that the api ve

- **Category:** places
- **Website:** https://waterlinked.com
- **API:** https://demo.waterlinked.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Temperature about

`places.waterlinked_about.get` · `GET /api/v1/about/temperature` · passed 3/3 live tests, ~195 ms

Get board temperature

Example:

```json
{
  "action": "places.waterlinked_about.get",
  "inputs": {}
}
```

### GetAntennaConfig config

`places.waterlinked_config.get` · `GET /api/v1/config/antenna` · passed 3/3 live tests, ~258 ms

Get Antenna configuration

Example:

```json
{
  "action": "places.waterlinked_config.get",
  "inputs": {}
}
```

### Get config

`places.waterlinked_config2.get` · `GET /api/v1/config/generic` · passed 3/3 live tests, ~216 ms

Get generic configuration

Example:

```json
{
  "action": "places.waterlinked_config2.get",
  "inputs": {}
}
```

### GetIP config

`places.waterlinked_config3.get` · `GET /api/v1/config/ip` · passed 3/3 live tests, ~176 ms

Get IP configuration

Example:

```json
{
  "action": "places.waterlinked_config3.get",
  "inputs": {}
}
```

### ListReceiver config

`places.waterlinked_config.list` · `GET /api/v1/config/receivers/` · passed 3/3 live tests, ~265 ms

(Re)Load current receiver settings and return them

Example:

```json
{
  "action": "places.waterlinked_config.list",
  "inputs": {}
}
```

### GetWIFI config

`places.waterlinked_config4.get` · `GET /api/v1/config/wifi` · passed 3/3 live tests, ~90 ms

Get WIFI configuration

Example:

```json
{
  "action": "places.waterlinked_config4.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://waterlinked.com.
Forms found: 2 (0 search).

## Not used

- `/api/v1/about`: housekeeping endpoint (health/version), not useful to people
- `/api/v1/about/status`: housekeeping endpoint (health/version), not useful to people
- `/api/v1/config/receivers/{ID}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/poi/{ID}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/`: failed live test: not JSON
- `/api/v1/about/led`: failed live test: not JSON

