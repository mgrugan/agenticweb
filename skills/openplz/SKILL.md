# OpenPLZ Postcodes (Germany, Austria, Switzerland)

Look up towns by postcode, or postcodes by town name, in Germany, Austria and Switzerland - useful for local targeting and address checks.

- **Category:** places
- **Website:** https://www.openplzapi.org/en/
- **API:** https://openplzapi.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### German towns for a postcode

`places.openplz_postcodes.list` · `GET /de/Localities` · passed 3/3 live tests, ~134 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `postalCode` | yes | string | `"10115"` |

Example:

```json
{
  "action": "places.openplz_postcodes.list",
  "inputs": {
    "postalCode": "10115"
  }
}
```

### Postcodes of a German town

`places.openplz_postcodes2.list` · `GET /de/Localities` · passed 3/3 live tests, ~135 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"Berlin"` |

Example:

```json
{
  "action": "places.openplz_postcodes2.list",
  "inputs": {
    "name": "Berlin"
  }
}
```

### Austrian towns for a postcode

`places.openplz_postcodes3.list` · `GET /at/Localities` · passed 3/3 live tests, ~139 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `postalCode` | yes | string | `"1010"` |

Example:

```json
{
  "action": "places.openplz_postcodes3.list",
  "inputs": {
    "postalCode": "1010"
  }
}
```

### Swiss towns for a postcode

`places.openplz_postcodes4.list` · `GET /ch/Localities` · passed 3/3 live tests, ~128 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `postalCode` | yes | string | `"8001"` |

Example:

```json
{
  "action": "places.openplz_postcodes4.list",
  "inputs": {
    "postalCode": "8001"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.openplzapi.org.
Forms found: 2 (1 search).

