# The Water Linked Underwater GPS

API for the Water Linked Underwater GPS. For more details: http://www.waterlinked.com Recommended approach for connecting to a Underwater GPS via the API is: - If "GET /api/" times out, the Underwater GPS is not running (on this IP address) - If "GET /api/" responds with 200 OK check that the api ve

- **Category:** places
- **Website:** https://waterlinked.com
- **API:** https://demo.waterlinked.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get about

`places.waterlinked_about.get` · `GET /api/v1/about` · passed 3/3 live tests, ~114 ms

Get about information

Example:

```json
{
  "action": "places.waterlinked_about.get",
  "inputs": {}
}
```

### Status about

`places.waterlinked_about.list` · `GET /api/v1/about/status` · passed 3/3 live tests, ~113 ms

Get current IMU and GPS status

Example:

```json
{
  "action": "places.waterlinked_about.list",
  "inputs": {}
}
```

### Temperature about

`places.waterlinked_about2.get` · `GET /api/v1/about/temperature` · passed 3/3 live tests, ~1030 ms

Get board temperature

Example:

```json
{
  "action": "places.waterlinked_about2.get",
  "inputs": {}
}
```

### GetAntennaConfig config

`places.waterlinked_config.get` · `GET /api/v1/config/antenna` · passed 3/3 live tests, ~113 ms

Get Antenna configuration

Example:

```json
{
  "action": "places.waterlinked_config.get",
  "inputs": {}
}
```

### Get config

`places.waterlinked_config2.get` · `GET /api/v1/config/generic` · passed 3/3 live tests, ~275 ms

Get generic configuration

Example:

```json
{
  "action": "places.waterlinked_config2.get",
  "inputs": {}
}
```

### GetIP config

`places.waterlinked_config3.get` · `GET /api/v1/config/ip` · passed 3/3 live tests, ~1447 ms

Get IP configuration

Example:

```json
{
  "action": "places.waterlinked_config3.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://waterlinked.com.
Forms found: 2 (0 search).

## Not used

- `/api/v1/config/receivers/{ID}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/poi/{ID}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/`: failed live test: not JSON
- `/api/v1/about/led`: failed live test: not JSON

