# DummyJSON Sample Data

Ready-made sample data for mock-ups and demos: fake products with prices and reviews, fake users and quotes.

- **Category:** tools
- **Website:** https://dummyjson.com/docs
- **API:** https://dummyjson.com
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Sample user profiles

`tools.dummyjson_mockups.list` · `GET /users` · passed 3/3 live tests, ~153 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "tools.dummyjson_mockups.list",
  "inputs": {
    "limit": 3
  }
}
```

### A random quote

`tools.dummyjson_quotes.get` · `GET /quotes/random` · passed 3/3 live tests, ~152 ms

Example:

```json
{
  "action": "tools.dummyjson_quotes.get",
  "inputs": {}
}
```

### Sample products matching a keyword

`tools.dummyjson_mockups.search` · `GET /products/search` · passed 3/3 live tests, ~160 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"phone"` |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "tools.dummyjson_mockups.search",
  "inputs": {
    "q": "phone",
    "limit": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://dummyjson.com.

