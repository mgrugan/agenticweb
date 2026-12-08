# GLEIF Legal Entity Identifiers

Look up any company's Legal Entity Identifier (LEI), the global ID used in financial reporting: legal name, registered address, status, subsidiaries and the securities it has issued.

- **Category:** finance
- **Website:** https://www.gleif.org/en/lei-data/gleif-api
- **API:** https://api.gleif.org
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a company by its LEI

`finance.gleif_lei_lookup_lei.get` · `GET /api/v1/lei-records/{lei}` · passed 3/3 live tests, ~185 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lei` | yes | string | `"HWUPKR0MPOU8FGXBT394"` |

Example:

```json
{
  "action": "finance.gleif_lei_lookup_lei.get",
  "inputs": {
    "lei": "HWUPKR0MPOU8FGXBT394"
  }
}
```

### List the direct subsidiaries of a company

`finance.gleif_lei_lookup_lei2.get` · `GET /api/v1/lei-records/{lei}/direct-children` · passed 3/3 live tests, ~578 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lei` | yes | string | `"HWUPKR0MPOU8FGXBT394"` |

Example:

```json
{
  "action": "finance.gleif_lei_lookup_lei2.get",
  "inputs": {
    "lei": "HWUPKR0MPOU8FGXBT394"
  }
}
```

### Suggest matching company names (tolerates typos)

`finance.gleif_lei_lookup_lei.search` · `GET /api/v1/fuzzycompletions` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `field` | yes | string | `"entity.legalName"` |
| `q` | yes | string | `"Deutsche Bank"` |

Example:

```json
{
  "action": "finance.gleif_lei_lookup_lei.search",
  "inputs": {
    "field": "entity.legalName",
    "q": "Deutsche Bank"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.gleif.org.

## Not used

- `/api/v1/lei-records`: input name "filter[entity.legalName]" is not a plain identifier
- `/api/v1/lei-records`: input name "filter[bic]" is not a plain identifier

