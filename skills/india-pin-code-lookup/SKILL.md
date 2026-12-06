# India Postal PIN Code

Look up Indian post offices by PIN code or by name, with district and state, to check employee and supplier addresses.

- **Category:** places
- **Website:** http://www.postalpincode.in/Api-Details
- **API:** https://api.postalpincode.in
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Post offices for an Indian PIN code

`places.india_pin_code_looku_address.get` · `GET /pincode/{pincode}` · passed 3/3 live tests, ~252 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pincode` | yes | string | `"110001"` |

Example:

```json
{
  "action": "places.india_pin_code_looku_address.get",
  "inputs": {
    "pincode": "110001"
  }
}
```

### Find Indian post offices by name

`places.india_pin_code_looku_address2.get` · `GET /postoffice/{name}` · passed 3/3 live tests, ~136 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"Connaught"` |

Example:

```json
{
  "action": "places.india_pin_code_looku_address2.get",
  "inputs": {
    "name": "Connaught"
  }
}
```

## Site map

Crawled 3 page(s) on http://www.postalpincode.in.
Forms found: 3 (0 search).

