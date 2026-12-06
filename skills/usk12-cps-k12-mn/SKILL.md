# Caledonia Public School District

The official website of Caledonia Public School District (Caledonia, MN): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.cps.k12.mn.us
- **API:** https://www.cps.k12.mn.us/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Caledonia Public School District

`education.usk12_cps_k12_mn_news.search` · `GET /posts` · passed 3/3 live tests, ~850 ms

Latest news, announcements and notices published on the official website of Caledonia Public School District (Caledonia, MN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_cps_k12_mn_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Caledonia Public School District

`education.usk12_cps_k12_mn_pages.search` · `GET /pages` · passed 3/3 live tests, ~2228 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Caledonia Public School District (Caledonia, MN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_cps_k12_mn_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Caledonia Public School District

`education.usk12_cps_k12_mn_search.search` · `GET /search` · passed 3/3 live tests, ~4782 ms

Search all news and pages on the official website of Caledonia Public School District (Caledonia, MN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"stocking"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_cps_k12_mn_search.search",
  "inputs": {
    "search": "stocking",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cps.k12.mn.us.

