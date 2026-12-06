# Bench And Bar 1565  1861

The official website of Bench And Bar 1565  1861: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.benchbar.us
- **API:** https://www.benchbar.us/wp-json/wp/v2
- **robots.txt:** 10 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bench And Bar 1565  1861

`places.usmuseum_benchbar_news.search` · `GET /posts` · passed 3/3 live tests, ~2323 ms

Latest news, announcements and notices published on the official website of Bench And Bar 1565  1861, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_benchbar_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bench And Bar 1565  1861

`places.usmuseum_benchbar_pages.search` · `GET /pages` · passed 3/3 live tests, ~2161 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bench And Bar 1565  1861.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_benchbar_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bench And Bar 1565  1861

`places.usmuseum_benchbar_search.search` · `GET /search` · passed 3/3 live tests, ~5251 ms

Search all news and pages on the official website of Bench And Bar 1565  1861 and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"meeting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_benchbar_search.search",
  "inputs": {
    "search": "meeting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.benchbar.us.

