# Alliance Virgil Roberts Leadership Academy District

The official website of Alliance Virgil Roberts Leadership Academy District (Los Angeles, CA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://avrlacademy.org
- **API:** https://avrlacademy.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Alliance Virgil Roberts Leadership Academy…

`education.usk12_avrlacademy_news.search` · `GET /posts` · passed 3/3 live tests, ~3866 ms

Latest news, announcements and notices published on the official website of Alliance Virgil Roberts Leadership Academy District (Los Angeles, CA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_avrlacademy_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Alliance Virgil Roberts Leadership Acad…

`education.usk12_avrlacademy_pages.search` · `GET /pages` · passed 3/3 live tests, ~2100 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Alliance Virgil Roberts Leadership Academy District (Los Angeles, CA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_avrlacademy_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Alliance Virgil Roberts Leadersh…

`education.usk12_avrlacademy_search.search` · `GET /search` · passed 3/3 live tests, ~4569 ms

Search all news and pages on the official website of Alliance Virgil Roberts Leadership Academy District (Los Angeles, CA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"october"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_avrlacademy_search.search",
  "inputs": {
    "search": "october",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://avrlacademy.org.

