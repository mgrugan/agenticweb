# Success School (79453)

The official website of Success School (79453) (Surprise, AZ): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.azcharter.com
- **API:** https://www.azcharter.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Success School (79453)

`education.usk12_azcharter_news.search` · `GET /posts` · passed 3/3 live tests, ~1079 ms

Latest news, announcements and notices published on the official website of Success School (79453) (Surprise, AZ), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_azcharter_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Success School (79453)

`education.usk12_azcharter_pages.search` · `GET /pages` · passed 3/3 live tests, ~1743 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Success School (79453) (Surprise, AZ).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_azcharter_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Success School (79453)

`education.usk12_azcharter_search.search` · `GET /search` · passed 3/3 live tests, ~1840 ms

Search all news and pages on the official website of Success School (79453) (Surprise, AZ) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"kindergarten"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_azcharter_search.search",
  "inputs": {
    "search": "kindergarten",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.azcharter.com.

