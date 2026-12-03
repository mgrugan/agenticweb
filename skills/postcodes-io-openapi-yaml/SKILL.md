# API Reference - Postcodes.io

Postcodes.io is a free postcode lookup API and geocoder for the UK. ## Endpoint All services can be accessed from the following endpoint. ``` https://api.postcodes.io ``` The API accepts GET and POST requests. POST methods use content type `application/json`. ## Responses Each response comes with an

- **Category:** web
- **Website:** https://postcodes.io
- **API:** https://api.postcodes.io
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Retrieve a Random Place

`web.postcodes_openapi_ya_places.list` · `GET /random/places` · passed 3/3 live tests, ~553 ms

Returns a randomly selected place from the database along with all its associated geographical and administrative data. Useful for testing or displaying sample location data.

Example:

```json
{
  "action": "web.postcodes_openapi_ya_places.list",
  "inputs": {}
}
```

### Lookup Postcode

`web.postcodes_openapi_ya_postcodes.get` · `GET /postcodes/{postcode}` · passed 3/3 live tests, ~42 ms

### Postcode Data Lookup a UK postcode against the ONS Postcode Directory (ONSPD). The response is a fully resolved record — every administrative, electoral, statistical and health geography that ONSPD ships for the postcode is returned at the top level by its human-readable name, with the equivalent GSS / official codes mirrored under the `codes` object. The same shape is returned by `/postcodes`

| Input | Required | Type | Tested with |
|---|---|---|---|
| `postcode` | yes | string | `"SW1A 2AA"` |

Example:

```json
{
  "action": "web.postcodes_openapi_ya_postcodes.get",
  "inputs": {
    "postcode": "SW1A 2AA"
  }
}
```

### Find the Nearest Postcodes

`web.postcodes_openapi_ya_postcodes2.get` · `GET /postcodes/{postcode}/nearest` · passed 3/3 live tests, ~559 ms

Returns a list of postcodes geographically nearest to the specified postcode, ordered by proximity (closest first).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `postcode` | yes | string | `"SW1A 2AA"` |

Example:

```json
{
  "action": "web.postcodes_openapi_ya_postcodes2.get",
  "inputs": {
    "postcode": "SW1A 2AA"
  }
}
```

### Find an Outward Code

`web.postcodes_openapi_ya_outward_codes.get` · `GET /outcodes/{outcode}` · passed 3/3 live tests, ~64 ms

Returns aggregated information for postcodes grouped by their shared outward code. The outward code is the first half of any postcode (3-4 characters and followed by a space). E.g. `SW1A` is the outward code for `SW1A 1AA`.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `outcode` | yes | string | `"SW1A"` |

Example:

```json
{
  "action": "web.postcodes_openapi_ya_outward_codes.get",
  "inputs": {
    "outcode": "SW1A"
  }
}
```

## Site map

Crawled 3 page(s) on https://postcodes.io.

## Not used

- `/places/{code}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/postcodes`: failed live test: HTTP 400
- `/random/postcodes`: failed live test: unstable response shape
- `/places`: failed live test: HTTP 400
- `/terminated_postcodes/{postcode}`: failed live test: HTTP 404
- `/scotland/postcodes/{postcode}`: failed live test: HTTP 404

