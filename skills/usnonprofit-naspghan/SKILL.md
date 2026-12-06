# North American Society for Pediatric Gastroenterology, Hepatology, and Nutrition

The official website of North American Society for Pediatric Gastroenterology, Hepatology, and Nutrition: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://naspghan.org
- **API:** https://naspghan.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from North American Society for Pediatric Gastr…

`social.usnonprofit_naspghan_news.search` · `GET /posts` · passed 3/3 live tests, ~1100 ms

Latest news, announcements and notices published on the official website of North American Society for Pediatric Gastroenterology, Hepatology, and Nutrition, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_naspghan_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of North American Society for Pediatric Ga…

`social.usnonprofit_naspghan_pages.search` · `GET /pages` · passed 3/3 live tests, ~1047 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of North American Society for Pediatric Gastroenterology, Hepatology, and Nutrition.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_naspghan_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of North American Society for Pedia…

`social.usnonprofit_naspghan_search.search` · `GET /search` · passed 3/3 live tests, ~1055 ms

Search all news and pages on the official website of North American Society for Pediatric Gastroenterology, Hepatology, and Nutrition and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"pediatric"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_naspghan_search.search",
  "inputs": {
    "search": "pediatric",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://naspghan.org.

