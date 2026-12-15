# Houses of the Oireachtas (Irish Parliament)

Irish parliament open data: bills and acts with their status, parliamentary questions, and members of the Dáil and Seanad.

- **Category:** government
- **Website:** https://api.oireachtas.ie/
- **API:** https://api.oireachtas.ie
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List Irish bills and acts, filtered by status and year

`government.oireachtas_ireland_p_legislation.get` · `GET /v1/legislation` · passed 3/3 live tests, ~180 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `3` |
| `bill_status` | no | string |  |
| `bill_year` | no | integer |  |

Example:

```json
{
  "action": "government.oireachtas_ireland_p_legislation.get",
  "inputs": {
    "limit": 3
  }
}
```

### List parliamentary questions put to ministers

`government.oireachtas_ireland_p_parliament.list` · `GET /v1/questions` · passed 3/3 live tests, ~115 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `3` |
| `qtype` | no | string |  |

Example:

```json
{
  "action": "government.oireachtas_ireland_p_parliament.list",
  "inputs": {
    "limit": 3
  }
}
```

### List members of the Dáil or Seanad

`government.oireachtas_ireland_p_parliament2.list` · `GET /v1/members` · passed 3/3 live tests, ~263 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `3` |
| `chamber` | no | string |  |
| `house_no` | no | integer |  |

Example:

```json
{
  "action": "government.oireachtas_ireland_p_parliament2.list",
  "inputs": {
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://api.oireachtas.ie.

