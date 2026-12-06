# Compass Rose Public Schools

The official website of Compass Rose Public Schools (San Antonio, TX): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://compassrosesa.org
- **API:** https://compassrosesa.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Compass Rose Public Schools

`education.usk12_compassrosesa_news.search` · `GET /posts` · passed 3/3 live tests, ~2686 ms

Latest news, announcements and notices published on the official website of Compass Rose Public Schools (San Antonio, TX), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_compassrosesa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Compass Rose Public Schools

`education.usk12_compassrosesa_search.search` · `GET /search` · passed 3/3 live tests, ~1765 ms

Search all news and pages on the official website of Compass Rose Public Schools (San Antonio, TX) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"kebutuhan"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_compassrosesa_search.search",
  "inputs": {
    "search": "kebutuhan",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://compassrosesa.org.

## Not used

- `/pages`: failed live test: empty list

