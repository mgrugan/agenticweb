# Amistad Academy District

The official website of Amistad Academy District (New Haven, CT): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.achievementfirst.org
- **API:** https://www.achievementfirst.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Amistad Academy District

`education.usk12_achievementfir_news.search` · `GET /posts` · passed 3/3 live tests, ~5603 ms

Latest news, announcements and notices published on the official website of Amistad Academy District (New Haven, CT), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_achievementfir_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Amistad Academy District

`education.usk12_achievementfir_pages.search` · `GET /pages` · passed 3/3 live tests, ~4897 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Amistad Academy District (New Haven, CT).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_achievementfir_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Amistad Academy District

`education.usk12_achievementfir_search.search` · `GET /search` · passed 3/3 live tests, ~6651 ms

Search all news and pages on the official website of Amistad Academy District (New Haven, CT) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"confident"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_achievementfir_search.search",
  "inputs": {
    "search": "confident",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.achievementfirst.org.

