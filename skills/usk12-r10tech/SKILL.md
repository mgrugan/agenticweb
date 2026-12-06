# Brunswick-Region 10

The official website of Brunswick-Region 10 (Brunswick, ME): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://r10tech.org
- **API:** https://r10tech.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Brunswick-Region 10

`education.usk12_r10tech_news.search` · `GET /posts` · passed 3/3 live tests, ~951 ms

Latest news, announcements and notices published on the official website of Brunswick-Region 10 (Brunswick, ME), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_r10tech_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Brunswick-Region 10

`education.usk12_r10tech_pages.search` · `GET /pages` · passed 3/3 live tests, ~503 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Brunswick-Region 10 (Brunswick, ME).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_r10tech_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Brunswick-Region 10

`education.usk12_r10tech_search.search` · `GET /search` · passed 3/3 live tests, ~450 ms

Search all news and pages on the official website of Brunswick-Region 10 (Brunswick, ME) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"transforming"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_r10tech_search.search",
  "inputs": {
    "search": "transforming",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://r10tech.org.

