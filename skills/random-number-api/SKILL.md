# Random Number

Get random whole numbers in a range, for making arithmetic questions, picking students or seating plans.

- **Category:** education
- **Website:** https://www.randomnumberapi.com/
- **API:** https://www.randomnumberapi.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get random whole numbers between a minimum and maximum

`education.random_number_api_maths.get` · `GET /api/v1.0/random` · passed 3/3 live tests, ~164 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `min` | yes | integer | `1` |
| `max` | yes | integer | `100` |
| `count` | yes | integer | `5` |

Example:

```json
{
  "action": "education.random_number_api_maths.get",
  "inputs": {
    "min": 1,
    "max": 100,
    "count": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.randomnumberapi.com.

