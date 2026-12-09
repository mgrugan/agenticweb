# UN Comtrade (public preview and reference codes)

Get headline international trade values between countries by HS product code, and the official UN country and partner code lists.

- **Category:** data
- **Website:** https://comtradedeveloper.un.org/
- **API:** https://comtradeapi.un.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List reporting countries with UN M49 and ISO codes

`data.un_comtrade_public_reference.get` · `GET /files/v1/app/reference/Reporters.json` · passed 3/3 live tests, ~175 ms

Example:

```json
{
  "action": "data.un_comtrade_public_reference.get",
  "inputs": {}
}
```

### List all available reference code tables

`data.un_comtrade_public_reference2.get` · `GET /files/v1/app/reference/ListofReferences.json` · passed 3/3 live tests, ~142 ms

Example:

```json
{
  "action": "data.un_comtrade_public_reference2.get",
  "inputs": {}
}
```

### Get annual goods trade for a reporter, partner and product

`data.un_comtrade_public_trade.get` · `GET /public/v1/preview/C/A/HS` · passed 3/3 live tests, ~628 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `reporterCode` | yes | integer | `276` |
| `period` | yes | string | `"2022"` |
| `partnerCode` | yes | integer | `0` |
| `cmdCode` | yes | string | `"TOTAL"` |
| `flowCode` | yes | string | `"X"` |

Example:

```json
{
  "action": "data.un_comtrade_public_trade.get",
  "inputs": {
    "reporterCode": 276,
    "period": "2022",
    "partnerCode": 0,
    "cmdCode": "TOTAL",
    "flowCode": "X"
  }
}
```

## Site map

Crawled 2 page(s) on https://comtradedeveloper.un.org.

