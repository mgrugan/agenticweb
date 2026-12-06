# Black Hills Special Services Cooperative

The official website of Black Hills Special Services Cooperative (Sturgis, SD): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://bhssc.org
- **API:** https://bhssc.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Black Hills Special Services Cooperative

`education.usk12_bhssc_news.search` · `GET /posts` · passed 3/3 live tests, ~1466 ms

Latest news, announcements and notices published on the official website of Black Hills Special Services Cooperative (Sturgis, SD), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_bhssc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Black Hills Special Services Cooperative

`education.usk12_bhssc_pages.search` · `GET /pages` · passed 3/3 live tests, ~2268 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Black Hills Special Services Cooperative (Sturgis, SD).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_bhssc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Black Hills Special Services Coo…

`education.usk12_bhssc_search.search` · `GET /search` · passed 3/3 live tests, ~5062 ms

Search all news and pages on the official website of Black Hills Special Services Cooperative (Sturgis, SD) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"establish"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_bhssc_search.search",
  "inputs": {
    "search": "establish",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bhssc.org.

