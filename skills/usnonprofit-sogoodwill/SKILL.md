# Southern Oregon Goodwill Industries

The official website of Southern Oregon Goodwill Industries: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.sogoodwill.org
- **API:** https://www.sogoodwill.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 4s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Southern Oregon Goodwill Industries

`social.usnonprofit_sogoodwi_news.search` · `GET /posts` · passed 3/3 live tests, ~639 ms

Latest news, announcements and notices published on the official website of Southern Oregon Goodwill Industries, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sogoodwi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Southern Oregon Goodwill Industries

`social.usnonprofit_sogoodwi_pages.search` · `GET /pages` · passed 3/3 live tests, ~614 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Southern Oregon Goodwill Industries.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sogoodwi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Southern Oregon Goodwill Industries

`social.usnonprofit_sogoodwi_search.search` · `GET /search` · passed 3/3 live tests, ~317 ms

Search all news and pages on the official website of Southern Oregon Goodwill Industries and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"goodwill"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_sogoodwi_search.search",
  "inputs": {
    "search": "goodwill",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.sogoodwill.org.

