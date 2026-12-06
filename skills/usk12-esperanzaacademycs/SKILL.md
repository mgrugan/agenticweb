# Esperanza Academy CS

The official website of Esperanza Academy CS (Philadelphia, PA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.esperanzaacademycs.org
- **API:** https://www.esperanzaacademycs.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Esperanza Academy CS

`education.usk12_esperanzaacade_news.search` · `GET /posts` · passed 3/3 live tests, ~2354 ms

Latest news, announcements and notices published on the official website of Esperanza Academy CS (Philadelphia, PA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_esperanzaacade_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Esperanza Academy CS

`education.usk12_esperanzaacade_pages.search` · `GET /pages` · passed 3/3 live tests, ~3261 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Esperanza Academy CS (Philadelphia, PA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_esperanzaacade_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Esperanza Academy CS

`education.usk12_esperanzaacade_search.search` · `GET /search` · passed 3/3 live tests, ~4311 ms

Search all news and pages on the official website of Esperanza Academy CS (Philadelphia, PA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"partnership"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_esperanzaacade_search.search",
  "inputs": {
    "search": "partnership",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.esperanzaacademycs.org.

