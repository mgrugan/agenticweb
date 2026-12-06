# Iliff School of Theology

The official website of Iliff School of Theology: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.iliff.edu
- **API:** https://www.iliff.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Iliff School of Theology

`social.usnonprofit_iliff_news.search` · `GET /posts` · passed 3/3 live tests, ~1045 ms

Latest news, announcements and notices published on the official website of Iliff School of Theology, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iliff_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Iliff School of Theology

`social.usnonprofit_iliff_pages.search` · `GET /pages` · passed 3/3 live tests, ~3220 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Iliff School of Theology.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iliff_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Iliff School of Theology

`social.usnonprofit_iliff_search.search` · `GET /search` · passed 3/3 live tests, ~2647 ms

Search all news and pages on the official website of Iliff School of Theology and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"projects"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_iliff_search.search",
  "inputs": {
    "search": "projects",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.iliff.edu.

