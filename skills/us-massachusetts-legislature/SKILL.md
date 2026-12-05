# Massachusetts Legislature

Massachusetts bills and legislative committees.

- **Category:** government
- **Website:** https://malegislature.gov/api/swagger/index.html
- **API:** https://malegislature.gov
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List committees of a General Court

`government.us_massachusetts_leg_legislature.get` · `GET /api/GeneralCourts/{generalCourt}/Committees` · passed 3/3 live tests, ~802 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `generalCourt` | yes | string | `"194"` |

Example:

```json
{
  "action": "government.us_massachusetts_leg_legislature.get",
  "inputs": {
    "generalCourt": "194"
  }
}
```

### Get a bill by number

`government.us_massachusetts_leg_legislature2.get` · `GET /api/GeneralCourts/{generalCourt}/Documents/{billNumber}` · passed 3/3 live tests, ~957 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `generalCourt` | yes | string | `"194"` |
| `billNumber` | yes | string | `"H1"` |

Example:

```json
{
  "action": "government.us_massachusetts_leg_legislature2.get",
  "inputs": {
    "generalCourt": "194",
    "billNumber": "H1"
  }
}
```

## Site map

Crawled 1 page(s) on https://malegislature.gov.

