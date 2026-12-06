# Alexander Valley Union Elementary

The official website of Alexander Valley Union Elementary (Healdsburg, CA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.alexandervalleyusd.org
- **API:** https://www.alexandervalleyusd.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Alexander Valley Union Elementary

`education.usk12_alexandervalle_news.search` · `GET /posts` · passed 3/3 live tests, ~2406 ms

Latest news, announcements and notices published on the official website of Alexander Valley Union Elementary (Healdsburg, CA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_alexandervalle_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Alexander Valley Union Elementary

`education.usk12_alexandervalle_pages.search` · `GET /pages` · passed 3/3 live tests, ~1732 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Alexander Valley Union Elementary (Healdsburg, CA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_alexandervalle_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Alexander Valley Union Elementary

`education.usk12_alexandervalle_search.search` · `GET /search` · passed 3/3 live tests, ~1158 ms

Search all news and pages on the official website of Alexander Valley Union Elementary (Healdsburg, CA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"report"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_alexandervalle_search.search",
  "inputs": {
    "search": "report",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.alexandervalleyusd.org.

