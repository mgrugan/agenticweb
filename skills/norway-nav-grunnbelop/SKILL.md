# NAV Basic Amount (Grunnbeløp)

Norway's National Insurance basic amount (G) for a date, the figure that pension, sick pay and many payroll thresholds are set from.

- **Category:** finance
- **Website:** https://g.nav.no/
- **API:** https://g.nav.no
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Basic amount (G) in force on a date

`finance.norway_nav_grunnbelo_payroll.get` · `GET /api/v1/grunnbeloep` · passed 3/3 live tests, ~291 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dato` | yes | string | `"2024-06-01"` |

Example:

```json
{
  "action": "finance.norway_nav_grunnbelo_payroll.get",
  "inputs": {
    "dato": "2024-06-01"
  }
}
```

## Site map

Crawled 2 page(s) on https://g.nav.no.

