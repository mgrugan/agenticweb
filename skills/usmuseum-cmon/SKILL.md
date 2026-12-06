# Golisano Children'S Museum Of Naples

The official website of Golisano Children'S Museum Of Naples: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.cmon.org
- **API:** https://www.cmon.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Golisano Children'S Museum Of Naples

`places.usmuseum_cmon_news.search` · `GET /posts` · passed 3/3 live tests, ~6143 ms

Latest news, announcements and notices published on the official website of Golisano Children'S Museum Of Naples, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_cmon_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Golisano Children'S Museum Of Naples

`places.usmuseum_cmon_pages.search` · `GET /pages` · passed 3/3 live tests, ~1024 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Golisano Children'S Museum Of Naples.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_cmon_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Golisano Children'S Museum Of Na…

`places.usmuseum_cmon_search.search` · `GET /search` · passed 3/3 live tests, ~1968 ms

Search all news and pages on the official website of Golisano Children'S Museum Of Naples and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"snowstorm"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_cmon_search.search",
  "inputs": {
    "search": "snowstorm",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cmon.org.

