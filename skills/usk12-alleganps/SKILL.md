# Allegan Public Schools

The official website of Allegan Public Schools (Allegan, MI): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://alleganps.org
- **API:** https://alleganps.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Allegan Public Schools

`education.usk12_alleganps_news.search` · `GET /posts` · passed 3/3 live tests, ~3015 ms

Latest news, announcements and notices published on the official website of Allegan Public Schools (Allegan, MI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_alleganps_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Allegan Public Schools

`education.usk12_alleganps_pages.search` · `GET /pages` · passed 3/3 live tests, ~3147 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Allegan Public Schools (Allegan, MI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_alleganps_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Allegan Public Schools

`education.usk12_alleganps_search.search` · `GET /search` · passed 3/3 live tests, ~2459 ms

Search all news and pages on the official website of Allegan Public Schools (Allegan, MI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"qualifies"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_alleganps_search.search",
  "inputs": {
    "search": "qualifies",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://alleganps.org.

