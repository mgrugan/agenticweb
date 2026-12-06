# Closter Public School District

The official website of Closter Public School District (Closter, NJ): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.closterschools.org
- **API:** https://www.closterschools.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Closter Public School District

`education.usk12_closterschools_news.search` · `GET /posts` · passed 3/3 live tests, ~4824 ms

Latest news, announcements and notices published on the official website of Closter Public School District (Closter, NJ), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_closterschools_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Closter Public School District

`education.usk12_closterschools_search.search` · `GET /search` · passed 3/3 live tests, ~5283 ms

Search all news and pages on the official website of Closter Public School District (Closter, NJ) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"tenakill"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_closterschools_search.search",
  "inputs": {
    "search": "tenakill",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.closterschools.org.

## Not used

- `/pages`: failed live test: timeout

