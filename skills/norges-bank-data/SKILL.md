# Norges Bank Data

Official Norwegian krone exchange rates, the Norges Bank policy rate and the NOWA overnight rate from the central bank of Norway.

- **Category:** finance
- **Website:** https://www.norges-bank.no/en/topics/Statistics/open-data/
- **API:** https://data.norges-bank.no
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### NOWA overnight rate, most recent days

`finance.norges_bank_data_rates.get` · `GET /api/data/SHORT_RATES/B.NOWA.ON.R` · passed 3/3 live tests, ~690 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"sdmx-json"` |
| `lastNObservations` | no | integer |  |
| `locale` | no | string |  |

Example:

```json
{
  "action": "finance.norges_bank_data_rates.get",
  "inputs": {
    "format": "sdmx-json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.norges-bank.no.
Publishes llms.txt.

## Not used

- `/api/data/IR/B.KPRA.SD.R`: failed live test: response exceeds 1000000 bytes
- `/api/data/EXR/B.{currency}.NOK.SP`: failed live test: response exceeds 1000000 bytes

