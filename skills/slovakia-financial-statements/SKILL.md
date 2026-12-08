# Slovakia Register of Financial Statements

Find the annual financial statements Slovak companies have filed with the official register, starting from a company's registration number.

- **Category:** finance
- **Website:** https://www.registeruz.sk/cruz-public/home/api
- **API:** https://www.registeruz.sk
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Company details and the IDs of its filed statements and annual reports

`finance.slovakia_financial_s_financials.get` · `GET /cruz-public/api/uctovna-jednotka` · passed 3/3 live tests, ~236 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `388477` |

Example:

```json
{
  "action": "finance.slovakia_financial_s_financials.get",
  "inputs": {
    "id": 388477
  }
}
```

### Details of one filed financial statement

`finance.slovakia_financial_s_financials2.get` · `GET /cruz-public/api/uctovna-zavierka` · passed 3/3 live tests, ~242 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `4804924` |

Example:

```json
{
  "action": "finance.slovakia_financial_s_financials2.get",
  "inputs": {
    "id": 4804924
  }
}
```

## Site map

Crawled 3 page(s) on https://www.registeruz.sk.
Forms found: 5 (0 search).

## Not used

- `/cruz-public/api/uctovne-jednotky`: input name "zmenene-od" is not a plain identifier

