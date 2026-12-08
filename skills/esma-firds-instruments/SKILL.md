# ESMA Financial Instruments (FIRDS)

Look up a security by ISIN in the EU markets regulator's reference database: instrument name, type, issuer LEI, currency and the venues where it trades.

- **Category:** finance
- **Website:** https://registers.esma.europa.eu/publication/searchRegister?core=esma_registers_firds
- **API:** https://registers.esma.europa.eu
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a financial instrument by ISIN

`finance.esma_firds_instrumen_securities.search` · `GET /solr/esma_registers_firds/select` · passed 3/3 live tests, ~218 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"isin:US0378331005"` |
| `wt` | yes | string | `"json"` |
| `rows` | no | integer | `2` |

Example:

```json
{
  "action": "finance.esma_firds_instrumen_securities.search",
  "inputs": {
    "q": "isin:US0378331005",
    "wt": "json",
    "rows": 2
  }
}
```

## Site map

Crawled 3 page(s) on https://registers.esma.europa.eu.

