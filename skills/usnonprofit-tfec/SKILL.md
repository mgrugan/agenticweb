# The Foundation for Enhancing Communities

The official website of The Foundation for Enhancing Communities: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.tfec.org
- **API:** https://www.tfec.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Foundation for Enhancing Communities

`social.usnonprofit_tfec_news.search` · `GET /posts` · passed 3/3 live tests, ~515 ms

Latest news, announcements and notices published on the official website of The Foundation for Enhancing Communities, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_tfec_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Foundation for Enhancing Communities

`social.usnonprofit_tfec_pages.search` · `GET /pages` · passed 3/3 live tests, ~1678 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Foundation for Enhancing Communities.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_tfec_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Foundation for Enhancing Com…

`social.usnonprofit_tfec_search.search` · `GET /search` · passed 3/3 live tests, ~1458 ms

Search all news and pages on the official website of The Foundation for Enhancing Communities and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"communities"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_tfec_search.search",
  "inputs": {
    "search": "communities",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.tfec.org.

