# US Lobbying Disclosures

Official US Congress lobbying records: who lobbies for which client, on what issues and for how much, plus lobbyists' political contributions.

- **Category:** business
- **Website:** https://lda.gov/api/redoc/v1/
- **API:** https://lda.gov
- **robots.txt:** 2 rules apply, crawl delay 4s
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### List of lobbying issue areas and their codes

`business.us_lobbying_disclosu_lobbying.list` · `GET /api/v1/constants/filing/lobbyingactivityissues/` · passed 3/3 live tests, ~195 ms

Example:

```json
{
  "action": "business.us_lobbying_disclosu_lobbying.list",
  "inputs": {}
}
```

### Find lobbying firms and in-house lobbying organisations by name

`business.us_lobbying_disclosu_lobbying2.list` · `GET /api/v1/registrants/` · passed 3/3 live tests, ~277 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `registrant_name` | yes | string | `"Akin"` |
| `page_size` | no | integer | `2` |

Example:

```json
{
  "action": "business.us_lobbying_disclosu_lobbying2.list",
  "inputs": {
    "registrant_name": "Akin",
    "page_size": 2
  }
}
```

### Find lobbying clients by name

`business.us_lobbying_disclosu_lobbying3.list` · `GET /api/v1/clients/` · passed 3/3 live tests, ~402 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `client_name` | yes | string | `"Visa"` |
| `page_size` | no | integer | `2` |

Example:

```json
{
  "action": "business.us_lobbying_disclosu_lobbying3.list",
  "inputs": {
    "client_name": "Visa",
    "page_size": 2
  }
}
```

### Lobbying reports filed for a client in a given year

`business.us_lobbying_disclosu_lobbying4.list` · `GET /api/v1/filings/` · passed 3/3 live tests, ~488 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `filing_year` | yes | integer | `2024` |
| `client_name` | yes | string | `"Visa"` |
| `page_size` | no | integer | `2` |

Example:

```json
{
  "action": "business.us_lobbying_disclosu_lobbying4.list",
  "inputs": {
    "filing_year": 2024,
    "client_name": "Visa",
    "page_size": 2
  }
}
```

## Site map

Crawled 3 page(s) on https://lda.gov.
Forms found: 1 (0 search).

