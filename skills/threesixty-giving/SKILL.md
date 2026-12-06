# 360Giving Grants

UK grants data: for a charity or other organisation, list the grants it received or made, with funder, amount and date. Useful for checking grant income.

- **Category:** business
- **Website:** https://api.threesixtygiving.org/
- **API:** https://api.threesixtygiving.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Summary of an organisation's grants

`business.threesixty_giving_grants.get` · `GET /api/v1/org/{org_id}/` · passed 3/3 live tests, ~140 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `org_id` | yes | string | `"GB-CHC-202918"` |

Example:

```json
{
  "action": "business.threesixty_giving_grants.get",
  "inputs": {
    "org_id": "GB-CHC-202918"
  }
}
```

### Grants an organisation received

`business.threesixty_giving_grants2.get` · `GET /api/v1/org/{org_id}/grants_received/` · passed 3/3 live tests, ~264 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `org_id` | yes | string | `"GB-CHC-202918"` |
| `limit` | no | integer | `3` |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "business.threesixty_giving_grants2.get",
  "inputs": {
    "org_id": "GB-CHC-202918",
    "limit": 3
  }
}
```

### Grants an organisation made

`business.threesixty_giving_grants3.get` · `GET /api/v1/org/{org_id}/grants_made/` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `org_id` | yes | string | `"GB-CHC-202918"` |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "business.threesixty_giving_grants3.get",
  "inputs": {
    "org_id": "GB-CHC-202918",
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://api.threesixtygiving.org.

