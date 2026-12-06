# Bellingrath Gardens And Home

The official website of Bellingrath Gardens And Home: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://bellingrath.org
- **API:** https://bellingrath.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bellingrath Gardens And Home

`places.usmuseum_bellingrath_news.search` · `GET /posts` · passed 3/3 live tests, ~5718 ms

Latest news, announcements and notices published on the official website of Bellingrath Gardens And Home, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_bellingrath_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bellingrath Gardens And Home

`places.usmuseum_bellingrath_pages.search` · `GET /pages` · passed 3/3 live tests, ~7482 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bellingrath Gardens And Home.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_bellingrath_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bellingrath Gardens And Home

`places.usmuseum_bellingrath_search.search` · `GET /search` · passed 3/3 live tests, ~4416 ms

Search all news and pages on the official website of Bellingrath Gardens And Home and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"chrysanthemums"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_bellingrath_search.search",
  "inputs": {
    "search": "chrysanthemums",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bellingrath.org.
Publishes llms.txt.

