# Altar Valley Elementary District (4418)

The official website of Altar Valley Elementary District (4418) (Tucson, AZ): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.altarvalleyschools.org
- **API:** https://www.altarvalleyschools.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Altar Valley Elementary District (4418)

`education.usk12_altarvalleysch_news.search` · `GET /posts` · passed 3/3 live tests, ~5794 ms

Latest news, announcements and notices published on the official website of Altar Valley Elementary District (4418) (Tucson, AZ), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_altarvalleysch_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Altar Valley Elementary District (4418)

`education.usk12_altarvalleysch_pages.search` · `GET /pages` · passed 3/3 live tests, ~3751 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Altar Valley Elementary District (4418) (Tucson, AZ).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_altarvalleysch_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Altar Valley Elementary District…

`education.usk12_altarvalleysch_search.search` · `GET /search` · passed 3/3 live tests, ~3400 ms

Search all news and pages on the official website of Altar Valley Elementary District (4418) (Tucson, AZ) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"wonderland"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_altarvalleysch_search.search",
  "inputs": {
    "search": "wonderland",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.altarvalleyschools.org.

