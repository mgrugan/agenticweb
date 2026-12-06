# Western Reserve Land Conservancy

The official website of Western Reserve Land Conservancy: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://wrlandconservancy.org
- **API:** https://wrlandconservancy.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Western Reserve Land Conservancy

`social.usnonprofit_wrlandco_news.search` · `GET /posts` · passed 3/3 live tests, ~1017 ms

Latest news, announcements and notices published on the official website of Western Reserve Land Conservancy, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wrlandco_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Western Reserve Land Conservancy

`social.usnonprofit_wrlandco_pages.search` · `GET /pages` · passed 3/3 live tests, ~638 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Western Reserve Land Conservancy.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wrlandco_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Western Reserve Land Conservancy

`social.usnonprofit_wrlandco_search.search` · `GET /search` · passed 3/3 live tests, ~1955 ms

Search all news and pages on the official website of Western Reserve Land Conservancy and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"collaborating"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_wrlandco_search.search",
  "inputs": {
    "search": "collaborating",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://wrlandconservancy.org.

