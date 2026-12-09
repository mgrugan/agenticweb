# Oyez: US Supreme Court Cases

List Supreme Court cases by term and read a case's facts, question, decision and vote.

- **Category:** government
- **Website:** https://www.oyez.org/
- **API:** https://api.oyez.org
- **robots.txt:** 36 rules apply, crawl delay 10s
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Cases in a term

`government.us_oyez_supreme_cour_courts.list` · `GET /cases` · passed 3/3 live tests, ~143 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `filter` | yes | string | `"term:2022"` |
| `per_page` | no | integer | `3` |

Example:

```json
{
  "action": "government.us_oyez_supreme_cour_courts.list",
  "inputs": {
    "filter": "term:2022",
    "per_page": 3
  }
}
```

### One case

`government.us_oyez_supreme_cour_courts.search` · `GET /cases/{term}/{docket}` · passed 3/3 live tests, ~513 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `term` | yes | string | `"2022"` |
| `docket` | yes | string | `"21-476"` |

Example:

```json
{
  "action": "government.us_oyez_supreme_cour_courts.search",
  "inputs": {
    "term": "2022",
    "docket": "21-476"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.oyez.org.

