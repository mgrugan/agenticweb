# US Department of Justice News

Read recent Department of Justice press releases and blog posts.

- **Category:** government
- **Website:** https://www.justice.gov/developer/api-documentation/api_v1
- **API:** https://www.justice.gov
- **robots.txt:** 74 rules apply, crawl delay 10s
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Recent press releases

`government.us_justice_press_rel_justice.get` · `GET /api/v1/press_releases.json` · passed 3/3 live tests, ~414 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pagesize` | no | integer | `3` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "government.us_justice_press_rel_justice.get",
  "inputs": {
    "pagesize": 3
  }
}
```

### Recent blog entries

`government.us_justice_press_rel_justice2.get` · `GET /api/v1/blog_entries.json` · passed 3/3 live tests, ~243 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pagesize` | no | integer | `3` |

Example:

```json
{
  "action": "government.us_justice_press_rel_justice2.get",
  "inputs": {
    "pagesize": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://www.justice.gov.
Forms found: 6 (6 search).

