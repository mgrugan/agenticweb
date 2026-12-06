# Balzekas Museum Of Lithuanian Culture

The official website of Balzekas Museum Of Lithuanian Culture: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://balzekasmuseum.org
- **API:** https://balzekasmuseum.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Balzekas Museum Of Lithuanian Culture

`places.usmuseum_balzekasmus_news.search` · `GET /posts` · passed 3/3 live tests, ~1861 ms

Latest news, announcements and notices published on the official website of Balzekas Museum Of Lithuanian Culture, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_balzekasmus_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Balzekas Museum Of Lithuanian Culture

`places.usmuseum_balzekasmus_pages.search` · `GET /pages` · passed 3/3 live tests, ~1138 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Balzekas Museum Of Lithuanian Culture.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_balzekasmus_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Balzekas Museum Of Lithuanian Cu…

`places.usmuseum_balzekasmus_search.search` · `GET /search` · passed 3/3 live tests, ~3197 ms

Search all news and pages on the official website of Balzekas Museum Of Lithuanian Culture and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"theater"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_balzekasmus_search.search",
  "inputs": {
    "search": "theater",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://balzekasmuseum.org.

