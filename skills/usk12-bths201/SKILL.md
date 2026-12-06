# Belleville Twp HSD 201

The official website of Belleville Twp HSD 201 (Belleville, IL): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://bths201.org
- **API:** https://bths201.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Belleville Twp HSD 201

`education.usk12_bths201_news.search` · `GET /posts` · passed 3/3 live tests, ~1008 ms

Latest news, announcements and notices published on the official website of Belleville Twp HSD 201 (Belleville, IL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_bths201_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Belleville Twp HSD 201

`education.usk12_bths201_pages.search` · `GET /pages` · passed 3/3 live tests, ~2291 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Belleville Twp HSD 201 (Belleville, IL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_bths201_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Belleville Twp HSD 201

`education.usk12_bths201_search.search` · `GET /search` · passed 3/3 live tests, ~1031 ms

Search all news and pages on the official website of Belleville Twp HSD 201 (Belleville, IL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"information"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_bths201_search.search",
  "inputs": {
    "search": "information",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bths201.org.

