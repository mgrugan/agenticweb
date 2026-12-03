# API Reference - Postcodes.io

Postcodes.io is a free postcode lookup API and geocoder for the UK. ## Endpoint All services can be accessed from the following endpoint. ``` https://api.postcodes.io ``` The API accepts GET and POST requests. POST methods use content type `application/json`. ## Responses Each response comes with an

- **Category:** web
- **Website:** https://api.postcodes.io
- **API:** https://api.postcodes.io
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get a Random Postcode

`web.api_postcodes_openap_postcodes.list` · `GET /random/postcodes` · passed 3/3 live tests, ~788 ms

Returns a randomly selected postcode along with comprehensive geographic, administrative, and statistical data associated with that postcode.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `outcode` | no | string |  |

Example:

```json
{
  "action": "web.api_postcodes_openap_postcodes.list",
  "inputs": {}
}
```

### Lookup Postcode

`web.api_postcodes_openap_postcodes.get` · `GET /postcodes/{postcode}` · passed 3/3 live tests, ~414 ms

### Postcode Data Lookup a UK postcode against the ONS Postcode Directory (ONSPD). The response is a fully resolved record — every administrative, electoral, statistical and health geography that ONSPD ships for the postcode is returned at the top level by its human-readable name, with the equivalent GSS / official codes mirrored under the `codes` object. The same shape is returned by `/postcodes`

| Input | Required | Type | Tested with |
|---|---|---|---|
| `postcode` | yes | string | `"SW1A 2AA"` |

Example:

```json
{
  "action": "web.api_postcodes_openap_postcodes.get",
  "inputs": {
    "postcode": "SW1A 2AA"
  }
}
```

### Find the Nearest Postcodes

`web.api_postcodes_openap_postcodes2.get` · `GET /postcodes/{postcode}/nearest` · passed 3/3 live tests, ~811 ms

Returns a list of postcodes geographically nearest to the specified postcode, ordered by proximity (closest first).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `postcode` | yes | string | `"SW1A 2AA"` |

Example:

```json
{
  "action": "web.api_postcodes_openap_postcodes2.get",
  "inputs": {
    "postcode": "SW1A 2AA"
  }
}
```

### Find an Outward Code

`web.api_postcodes_openap_outward_codes.get` · `GET /outcodes/{outcode}` · passed 3/3 live tests, ~847 ms

Returns aggregated information for postcodes grouped by their shared outward code. The outward code is the first half of any postcode (3-4 characters and followed by a space). E.g. `SW1A` is the outward code for `SW1A 1AA`.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `outcode` | yes | string | `"SW1A"` |

Example:

```json
{
  "action": "web.api_postcodes_openap_outward_codes.get",
  "inputs": {
    "outcode": "SW1A"
  }
}
```

## Site map

Crawled 3 page(s) on https://api.postcodes.io.

## Not used

- `/places/{code}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/postcodes`: failed live test: HTTP 400
- `/places`: failed live test: HTTP 400
- `/random/places`: failed live test: unstable response shape
- `/terminated_postcodes/{postcode}`: failed live test: HTTP 404
- `/scotland/postcodes/{postcode}`: failed live test: HTTP 404

