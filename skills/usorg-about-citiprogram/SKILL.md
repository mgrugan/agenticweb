# Collaborative Institutional Training Initiative

The official website of Collaborative Institutional Training Initiative: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://about.citiprogram.org
- **API:** https://about.citiprogram.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Collaborative Institutional Training Initi…

`business.usorg_about_citiprog_news.search` · `GET /posts` · passed 3/3 live tests, ~1456 ms

Latest news, announcements and notices published on the official website of Collaborative Institutional Training Initiative, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_about_citiprog_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Collaborative Institutional Training In…

`business.usorg_about_citiprog_pages.search` · `GET /pages` · passed 3/3 live tests, ~2694 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Collaborative Institutional Training Initiative.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_about_citiprog_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Collaborative Institutional Trai…

`business.usorg_about_citiprog_search.search` · `GET /search` · passed 3/3 live tests, ~2476 ms

Search all news and pages on the official website of Collaborative Institutional Training Initiative and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"engineering"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_about_citiprog_search.search",
  "inputs": {
    "search": "engineering",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://about.citiprogram.org.

