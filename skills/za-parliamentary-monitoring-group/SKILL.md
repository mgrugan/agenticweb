# Parliamentary Monitoring Group (South Africa)

South African bills and parliamentary committees.

- **Category:** government
- **Website:** https://api.pmg.org.za/
- **API:** https://api.pmg.org.za
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List bills

`government.za_parliamentary_mon_parliament.get` · `GET /bill/` · passed 3/3 live tests, ~473 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | no | integer |  |

Example:

```json
{
  "action": "government.za_parliamentary_mon_parliament.get",
  "inputs": {}
}
```

### List parliamentary committees

`government.za_parliamentary_mon_parliament2.get` · `GET /committee/` · passed 3/3 live tests, ~356 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | no | integer |  |

Example:

```json
{
  "action": "government.za_parliamentary_mon_parliament2.get",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://api.pmg.org.za.

