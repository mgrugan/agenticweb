# India Community Center

The official website of India Community Center: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.indiacc.org
- **API:** https://www.indiacc.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from India Community Center

`social.usnonprofit_indiacc_news.search` · `GET /posts` · passed 3/3 live tests, ~3066 ms

Latest news, announcements and notices published on the official website of India Community Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_indiacc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of India Community Center

`social.usnonprofit_indiacc_pages.search` · `GET /pages` · passed 3/3 live tests, ~3994 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of India Community Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_indiacc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of India Community Center

`social.usnonprofit_indiacc_search.search` · `GET /search` · passed 3/3 live tests, ~1001 ms

Search all news and pages on the official website of India Community Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"seniors"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_indiacc_search.search",
  "inputs": {
    "search": "seniors",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.indiacc.org.

