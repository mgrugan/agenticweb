# Society for Historians of the Gilded Age and Progressive Era

The official website of Society for Historians of the Gilded Age and Progressive Era: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.shgape.org
- **API:** https://www.shgape.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Society for Historians of the Gilded Age a…

`social.usnonprofit_shgape_news.search` · `GET /posts` · passed 3/3 live tests, ~1655 ms

Latest news, announcements and notices published on the official website of Society for Historians of the Gilded Age and Progressive Era, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_shgape_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Society for Historians of the Gilded Ag…

`social.usnonprofit_shgape_pages.search` · `GET /pages` · passed 3/3 live tests, ~1973 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Society for Historians of the Gilded Age and Progressive Era.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_shgape_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Society for Historians of the Gi…

`social.usnonprofit_shgape_search.search` · `GET /search` · passed 3/3 live tests, ~1653 ms

Search all news and pages on the official website of Society for Historians of the Gilded Age and Progressive Era and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"president"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_shgape_search.search",
  "inputs": {
    "search": "president",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.shgape.org.

