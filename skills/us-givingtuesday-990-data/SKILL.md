# GivingTuesday 990 Data Commons

Look up a US nonprofit's IRS Form 990 e-filings by EIN: revenue, expenses, assets, compensation and about 120 other return fields per year.

- **Category:** finance
- **Website:** https://990data.givingtuesday.org/
- **API:** https://990-infrastructure.gtdata.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Form 990 filings (120 basic fields) for an EIN

`finance.us_givingtuesday_990_nonprofits.list` · `GET /irs-data/990basic120fields` · passed 3/3 live tests, ~443 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ein` | yes | string | `"131624241"` |

Example:

```json
{
  "action": "finance.us_givingtuesday_990_nonprofits.list",
  "inputs": {
    "ein": "131624241"
  }
}
```

## Site map

Crawled 3 page(s) on https://990data.givingtuesday.org.

