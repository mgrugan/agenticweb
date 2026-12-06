# Conemaugh Township Area SD

The official website of Conemaugh Township Area SD (Davidsville, PA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.ctasd.org
- **API:** https://www.ctasd.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Conemaugh Township Area SD

`education.usk12_ctasd_news.search` · `GET /posts` · passed 3/3 live tests, ~5932 ms

Latest news, announcements and notices published on the official website of Conemaugh Township Area SD (Davidsville, PA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_ctasd_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Conemaugh Township Area SD

`education.usk12_ctasd_pages.search` · `GET /pages` · passed 3/3 live tests, ~7988 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Conemaugh Township Area SD (Davidsville, PA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_ctasd_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Conemaugh Township Area SD

`education.usk12_ctasd_search.search` · `GET /search` · passed 3/3 live tests, ~5796 ms

Search all news and pages on the official website of Conemaugh Township Area SD (Davidsville, PA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"elementary"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_ctasd_search.search",
  "inputs": {
    "search": "elementary",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ctasd.org.

