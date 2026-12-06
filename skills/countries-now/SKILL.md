# Countries Now

Country facts for geography lessons and quizzes: capitals, states and provinces, currencies, flags and city populations.

- **Category:** places
- **Website:** https://countriesnow.space/
- **API:** https://countriesnow.space
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List every country with its capital city

`places.countries_now_countries.get` · `GET /api/v0.1/countries/capital` · passed 3/3 live tests, ~101 ms

Example:

```json
{
  "action": "places.countries_now_countries.get",
  "inputs": {}
}
```

### List the states or provinces of a country

`places.countries_now_countries2.get` · `GET /api/v0.1/countries/states/q` · passed 3/3 live tests, ~58 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `country` | yes | string | `"India"` |

Example:

```json
{
  "action": "places.countries_now_countries2.get",
  "inputs": {
    "country": "India"
  }
}
```

### Get the currency of a country

`places.countries_now_countries3.get` · `GET /api/v0.1/countries/currency/q` · passed 3/3 live tests, ~48 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `country` | yes | string | `"Kenya"` |

Example:

```json
{
  "action": "places.countries_now_countries3.get",
  "inputs": {
    "country": "Kenya"
  }
}
```

### Get a link to the flag image of a country

`places.countries_now_countries4.get` · `GET /api/v0.1/countries/flag/images/q` · passed 3/3 live tests, ~62 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `country` | yes | string | `"Nigeria"` |

Example:

```json
{
  "action": "places.countries_now_countries4.get",
  "inputs": {
    "country": "Nigeria"
  }
}
```

### Get the population history of a city

`places.countries_now_cities.get` · `GET /api/v0.1/countries/population/cities/q` · passed 3/3 live tests, ~52 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `city` | yes | string | `"lagos"` |

Example:

```json
{
  "action": "places.countries_now_cities.get",
  "inputs": {
    "city": "lagos"
  }
}
```

## Site map

Crawled 1 page(s) on https://countriesnow.space.

