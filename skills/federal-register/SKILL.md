# Federal Register

The daily journal of the US government: search new rules, proposed rules and notices from agencies such as the SEC, Treasury or the Federal Reserve.

- **Category:** finance
- **Website:** https://www.federalregister.gov/developers/documentation/api/v1
- **API:** https://www.federalregister.gov
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Documents on public inspection today, before they are published

`finance.federal_register_regulation.get` · `GET /api/v1/public-inspection-documents/current.json` · passed 3/3 live tests, ~36 ms

Example:

```json
{
  "action": "finance.federal_register_regulation.get",
  "inputs": {}
}
```

### Get one Federal Register document

`finance.federal_register_regulation2.get` · `GET /api/v1/documents/{documentNumber}.json` · passed 3/3 live tests, ~249 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `documentNumber` | yes | string | `"2023-13889"` |

Example:

```json
{
  "action": "finance.federal_register_regulation2.get",
  "inputs": {
    "documentNumber": "2023-13889"
  }
}
```

### Details of a federal agency

`finance.federal_register_agencies.get` · `GET /api/v1/agencies/{slug}` · passed 3/3 live tests, ~164 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `slug` | yes | string | `"securities-and-exchange-commission"` |

Example:

```json
{
  "action": "finance.federal_register_agencies.get",
  "inputs": {
    "slug": "securities-and-exchange-commission"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.federalregister.gov.

## Not used

- `/api/v1/documents.json`: input name "conditions[term]" is not a plain identifier
- `/api/v1/documents.json`: input name "conditions[agencies][]" is not a plain identifier

