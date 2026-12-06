# Crawford County Career & Technical Center

The official website of Crawford County Career & Technical Center (Meadville, PA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://crawfordctc.org
- **API:** https://crawfordctc.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Crawford County Career & Technical Center

`education.usk12_crawfordctc_news.search` · `GET /posts` · passed 3/3 live tests, ~3114 ms

Latest news, announcements and notices published on the official website of Crawford County Career & Technical Center (Meadville, PA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_crawfordctc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Crawford County Career & Technical Center

`education.usk12_crawfordctc_pages.search` · `GET /pages` · passed 3/3 live tests, ~3630 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Crawford County Career & Technical Center (Meadville, PA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_crawfordctc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Crawford County Career & Technic…

`education.usk12_crawfordctc_search.search` · `GET /search` · passed 3/3 live tests, ~2477 ms

Search all news and pages on the official website of Crawford County Career & Technical Center (Meadville, PA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"operating"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_crawfordctc_search.search",
  "inputs": {
    "search": "operating",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://crawfordctc.org.

