# Asheville Area Habitat for Humanity

The official website of Asheville Area Habitat for Humanity: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.ashevillehabitat.org
- **API:** https://www.ashevillehabitat.org/wp-json/wp/v2
- **robots.txt:** 43 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Asheville Area Habitat for Humanity

`social.usnonprofit_ashevill_news.search` · `GET /posts` · passed 3/3 live tests, ~1578 ms

Latest news, announcements and notices published on the official website of Asheville Area Habitat for Humanity, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ashevill_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Asheville Area Habitat for Humanity

`social.usnonprofit_ashevill_pages.search` · `GET /pages` · passed 3/3 live tests, ~1299 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Asheville Area Habitat for Humanity.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ashevill_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Asheville Area Habitat for Humanity

`social.usnonprofit_ashevill_search.search` · `GET /search` · passed 3/3 live tests, ~1851 ms

Search all news and pages on the official website of Asheville Area Habitat for Humanity and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"asheville"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ashevill_search.search",
  "inputs": {
    "search": "asheville",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ashevillehabitat.org.

