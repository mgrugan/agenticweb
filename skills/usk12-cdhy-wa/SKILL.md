# Washington Center for Deaf and Hard of Hearing Youth

The official website of Washington Center for Deaf and Hard of Hearing Youth (Vancouver, WA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.cdhy.wa.gov
- **API:** https://www.cdhy.wa.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Washington Center for Deaf and Hard of Hea…

`education.usk12_cdhy_wa_news.search` · `GET /posts` · passed 3/3 live tests, ~2494 ms

Latest news, announcements and notices published on the official website of Washington Center for Deaf and Hard of Hearing Youth (Vancouver, WA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_cdhy_wa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Washington Center for Deaf and Hard of …

`education.usk12_cdhy_wa_pages.search` · `GET /pages` · passed 3/3 live tests, ~3169 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Washington Center for Deaf and Hard of Hearing Youth (Vancouver, WA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_cdhy_wa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Washington Center for Deaf and H…

`education.usk12_cdhy_wa_search.search` · `GET /search` · passed 3/3 live tests, ~3148 ms

Search all news and pages on the official website of Washington Center for Deaf and Hard of Hearing Youth (Vancouver, WA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"interpreter"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_cdhy_wa_search.search",
  "inputs": {
    "search": "interpreter",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cdhy.wa.gov.

