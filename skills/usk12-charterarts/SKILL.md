# Lehigh Valley Charter High School for the Arts

The official website of Lehigh Valley Charter High School for the Arts (Bethlehem, PA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.charterarts.org
- **API:** https://www.charterarts.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Lehigh Valley Charter High School for the …

`education.usk12_charterarts_news.search` · `GET /posts` · passed 3/3 live tests, ~2519 ms

Latest news, announcements and notices published on the official website of Lehigh Valley Charter High School for the Arts (Bethlehem, PA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_charterarts_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Lehigh Valley Charter High School for t…

`education.usk12_charterarts_pages.search` · `GET /pages` · passed 3/3 live tests, ~2432 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Lehigh Valley Charter High School for the Arts (Bethlehem, PA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_charterarts_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Lehigh Valley Charter High Schoo…

`education.usk12_charterarts_search.search` · `GET /search` · passed 3/3 live tests, ~1113 ms

Search all news and pages on the official website of Lehigh Valley Charter High School for the Arts (Bethlehem, PA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"literary"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_charterarts_search.search",
  "inputs": {
    "search": "literary",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.charterarts.org.

