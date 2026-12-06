# Cranberry Area SD

The official website of Cranberry Area SD (Seneca, PA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.cranberrysd.org
- **API:** https://www.cranberrysd.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cranberry Area SD

`education.usk12_cranberrysd_news.search` · `GET /posts` · passed 3/3 live tests, ~852 ms

Latest news, announcements and notices published on the official website of Cranberry Area SD (Seneca, PA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_cranberrysd_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Cranberry Area SD

`education.usk12_cranberrysd_pages.search` · `GET /pages` · passed 3/3 live tests, ~1728 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Cranberry Area SD (Seneca, PA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_cranberrysd_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cranberry Area SD

`education.usk12_cranberrysd_search.search` · `GET /search` · passed 3/3 live tests, ~3652 ms

Search all news and pages on the official website of Cranberry Area SD (Seneca, PA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"competition"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_cranberrysd_search.search",
  "inputs": {
    "search": "competition",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cranberrysd.org.

