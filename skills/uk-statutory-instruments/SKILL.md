# UK Parliament Statutory Instruments

Statutory instruments laid before the UK Parliament, such as tax and accounting regulations: search by name and see procedure and laying dates.

- **Category:** government
- **Website:** https://statutoryinstruments-api.parliament.uk/index.html
- **API:** https://statutoryinstruments-api.parliament.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search UK statutory instruments by name

`government.uk_statutory_instrum_law.get` · `GET /api/v2/StatutoryInstrument` · passed 3/3 live tests, ~1610 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `Name` | yes | string | `"tax"` |
| `Take` | no | integer |  |
| `Skip` | no | integer |  |

Example:

```json
{
  "action": "government.uk_statutory_instrum_law.get",
  "inputs": {
    "Name": "tax"
  }
}
```

## Site map

Crawled 1 page(s) on https://statutoryinstruments-api.parliament.uk.

