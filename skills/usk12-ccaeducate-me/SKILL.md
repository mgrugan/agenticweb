# Commonwealth Charter Academy CS

The official website of Commonwealth Charter Academy CS (Harrisburg, PA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://ccaeducate.me
- **API:** https://ccaeducate.me/wp-json/wp/v2
- **robots.txt:** 24 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Commonwealth Charter Academy CS

`education.usk12_ccaeducate_news.search` · `GET /posts` · passed 3/3 live tests, ~2035 ms

Latest news, announcements and notices published on the official website of Commonwealth Charter Academy CS (Harrisburg, PA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_ccaeducate_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Commonwealth Charter Academy CS

`education.usk12_ccaeducate_pages.search` · `GET /pages` · passed 3/3 live tests, ~2479 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Commonwealth Charter Academy CS (Harrisburg, PA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_ccaeducate_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Commonwealth Charter Academy CS

`education.usk12_ccaeducate_search.search` · `GET /search` · passed 3/3 live tests, ~2494 ms

Search all news and pages on the official website of Commonwealth Charter Academy CS (Harrisburg, PA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"education"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_ccaeducate_search.search",
  "inputs": {
    "search": "education",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ccaeducate.me.

