# Burnt Hills-Ballston Lake Central School District

The official website of Burnt Hills-Ballston Lake Central School District (Burnt Hills, NY): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.bhbl.org
- **API:** https://www.bhbl.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Burnt Hills-Ballston Lake Central School D…

`education.usk12_bhbl_news.search` · `GET /posts` · passed 3/3 live tests, ~3724 ms

Latest news, announcements and notices published on the official website of Burnt Hills-Ballston Lake Central School District (Burnt Hills, NY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_bhbl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Burnt Hills-Ballston Lake Central Schoo…

`education.usk12_bhbl_pages.search` · `GET /pages` · passed 3/3 live tests, ~1729 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Burnt Hills-Ballston Lake Central School District (Burnt Hills, NY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_bhbl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Burnt Hills-Ballston Lake Centra…

`education.usk12_bhbl_search.search` · `GET /search` · passed 3/3 live tests, ~7142 ms

Search all news and pages on the official website of Burnt Hills-Ballston Lake Central School District (Burnt Hills, NY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"picture"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_bhbl_search.search",
  "inputs": {
    "search": "picture",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bhbl.org.

