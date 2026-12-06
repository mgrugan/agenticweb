# The Neighborhood Christian Clinic

The official website of The Neighborhood Christian Clinic: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://thechristianclinic.org
- **API:** https://thechristianclinic.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Neighborhood Christian Clinic

`social.usnonprofit_thechris_news.search` · `GET /posts` · passed 3/3 live tests, ~1169 ms

Latest news, announcements and notices published on the official website of The Neighborhood Christian Clinic, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_thechris_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Neighborhood Christian Clinic

`social.usnonprofit_thechris_pages.search` · `GET /pages` · passed 3/3 live tests, ~1715 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Neighborhood Christian Clinic.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_thechris_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Neighborhood Christian Clinic

`social.usnonprofit_thechris_search.search` · `GET /search` · passed 3/3 live tests, ~2646 ms

Search all news and pages on the official website of The Neighborhood Christian Clinic and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"alejandro"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_thechris_search.search",
  "inputs": {
    "search": "alejandro",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://thechristianclinic.org.
Publishes llms.txt.

