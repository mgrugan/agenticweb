# Allentown Art Museum

The official website of Allentown Art Museum (Allentown, PA): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.allentownartmuseum.org
- **API:** https://www.allentownartmuseum.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Allentown Art Museum

`places.usmuseum_allentownar_news.search` · `GET /posts` · passed 3/3 live tests, ~1779 ms

Latest news, announcements and notices published on the official website of Allentown Art Museum (Allentown, PA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_allentownar_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Allentown Art Museum

`places.usmuseum_allentownar_pages.search` · `GET /pages` · passed 3/3 live tests, ~2551 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Allentown Art Museum (Allentown, PA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_allentownar_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.allentownartmuseum.org.

## Not used

- `/search`: failed live test: empty list

