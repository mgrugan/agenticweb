# Lakehurst School District

The official website of Lakehurst School District (Lakehurst, NJ): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://lakehurstschool.org
- **API:** https://lakehurstschool.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Lakehurst School District

`education.usk12_lakehurstschoo_news.search` · `GET /posts` · passed 3/3 live tests, ~1504 ms

Latest news, announcements and notices published on the official website of Lakehurst School District (Lakehurst, NJ), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_lakehurstschoo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Lakehurst School District

`education.usk12_lakehurstschoo_pages.search` · `GET /pages` · passed 3/3 live tests, ~521 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Lakehurst School District (Lakehurst, NJ).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_lakehurstschoo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Lakehurst School District

`education.usk12_lakehurstschoo_search.search` · `GET /search` · passed 3/3 live tests, ~404 ms

Search all news and pages on the official website of Lakehurst School District (Lakehurst, NJ) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"community"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_lakehurstschoo_search.search",
  "inputs": {
    "search": "community",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://lakehurstschool.org.

