# CODAC Behavioral Health Services

The official website of CODAC Behavioral Health Services: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.codac.org
- **API:** https://www.codac.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from CODAC Behavioral Health Services

`social.usnonprofit_codac_news.search` · `GET /posts` · passed 3/3 live tests, ~4336 ms

Latest news, announcements and notices published on the official website of CODAC Behavioral Health Services, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_codac_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of CODAC Behavioral Health Services

`social.usnonprofit_codac_pages.search` · `GET /pages` · passed 3/3 live tests, ~3139 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of CODAC Behavioral Health Services.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_codac_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.codac.org.

## Not used

- `/search`: failed live test: timeout

