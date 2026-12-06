# Akron Art Museum

The official website of Akron Art Museum (Akron, OH): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://akronartmuseum.org
- **API:** https://akronartmuseum.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Akron Art Museum

`places.usmuseum_akronartmus_news.search` · `GET /posts` · passed 3/3 live tests, ~1913 ms

Latest news, announcements and notices published on the official website of Akron Art Museum (Akron, OH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_akronartmus_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Akron Art Museum

`places.usmuseum_akronartmus_pages.search` · `GET /pages` · passed 3/3 live tests, ~1876 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Akron Art Museum (Akron, OH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_akronartmus_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Akron Art Museum

`places.usmuseum_akronartmus_search.search` · `GET /search` · passed 3/3 live tests, ~1433 ms

Search all news and pages on the official website of Akron Art Museum (Akron, OH) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"against"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_akronartmus_search.search",
  "inputs": {
    "search": "against",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://akronartmuseum.org.
Publishes llms.txt.

