# Banca d'Italia Exchange Rates

Official exchange rates from the Bank of Italy for about 170 currencies against the euro, the US dollar or the old lira, for today or any past date.

- **Category:** finance
- **Website:** https://tassidicambio.bancaditalia.it/terzevalute-wf-ui-web/assets/files/Operating_Instructions.pdf
- **API:** https://tassidicambio.bancaditalia.it
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest exchange rates for all currencies

`finance.banca_ditalia_fx_fx.list` · `GET /terzevalute-wf-web/rest/v1.0/latestRates` · passed 3/3 live tests, ~551 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lang` | no | string |  |

Example:

```json
{
  "action": "finance.banca_ditalia_fx_fx.list",
  "inputs": {}
}
```

### List of currencies covered

`finance.banca_ditalia_fx_fx2.list` · `GET /terzevalute-wf-web/rest/v1.0/currencies` · passed 3/3 live tests, ~480 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lang` | no | string |  |

Example:

```json
{
  "action": "finance.banca_ditalia_fx_fx2.list",
  "inputs": {}
}
```

### Exchange rates for all currencies on a given day

`finance.banca_ditalia_fx_fx3.list` · `GET /terzevalute-wf-web/rest/v1.0/dailyRates` · passed 3/3 live tests, ~312 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `referenceDate` | yes | string | `"2024-01-15"` |
| `currencyIsoCode` | yes | string | `"EUR"` |
| `lang` | no | string |  |

Example:

```json
{
  "action": "finance.banca_ditalia_fx_fx3.list",
  "inputs": {
    "referenceDate": "2024-01-15",
    "currencyIsoCode": "EUR"
  }
}
```

## Site map

Crawled 1 page(s) on https://tassidicambio.bancaditalia.it.

