# Alliance Judy Ivie Burton Technology Academy High District

The official website of Alliance Judy Ivie Burton Technology Academy High District (Los Angeles, CA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.burtontech.org
- **API:** https://www.burtontech.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Alliance Judy Ivie Burton Technology Acade…

`education.usk12_burtontech_news.search` · `GET /posts` · passed 3/3 live tests, ~3676 ms

Latest news, announcements and notices published on the official website of Alliance Judy Ivie Burton Technology Academy High District (Los Angeles, CA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_burtontech_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Alliance Judy Ivie Burton Technology Ac…

`education.usk12_burtontech_pages.search` · `GET /pages` · passed 3/3 live tests, ~4018 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Alliance Judy Ivie Burton Technology Academy High District (Los Angeles, CA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_burtontech_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Alliance Judy Ivie Burton Techno…

`education.usk12_burtontech_search.search` · `GET /search` · passed 3/3 live tests, ~4519 ms

Search all news and pages on the official website of Alliance Judy Ivie Burton Technology Academy High District (Los Angeles, CA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"school"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_burtontech_search.search",
  "inputs": {
    "search": "school",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.burtontech.org.

