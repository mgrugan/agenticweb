# Alburnett Comm School District

The official website of Alburnett Comm School District (Alburnett, IA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://alburnettcsd.org
- **API:** https://alburnettcsd.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Alburnett Comm School District

`education.usk12_alburnettcsd_news.search` · `GET /posts` · passed 3/3 live tests, ~2988 ms

Latest news, announcements and notices published on the official website of Alburnett Comm School District (Alburnett, IA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_alburnettcsd_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Alburnett Comm School District

`education.usk12_alburnettcsd_pages.search` · `GET /pages` · passed 3/3 live tests, ~3823 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Alburnett Comm School District (Alburnett, IA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_alburnettcsd_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Alburnett Comm School District

`education.usk12_alburnettcsd_search.search` · `GET /search` · passed 3/3 live tests, ~2540 ms

Search all news and pages on the official website of Alburnett Comm School District (Alburnett, IA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"education"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_alburnettcsd_search.search",
  "inputs": {
    "search": "education",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://alburnettcsd.org.

