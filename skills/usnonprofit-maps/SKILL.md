# Multidisciplinary Association for Psychedelic Studies

The official website of Multidisciplinary Association for Psychedelic Studies: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://maps.org
- **API:** https://maps.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Multidisciplinary Association for Psychede…

`social.usnonprofit_maps_news.search` · `GET /posts` · passed 3/3 live tests, ~2213 ms

Latest news, announcements and notices published on the official website of Multidisciplinary Association for Psychedelic Studies, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_maps_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Multidisciplinary Association for Psych…

`social.usnonprofit_maps_pages.search` · `GET /pages` · passed 3/3 live tests, ~521 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Multidisciplinary Association for Psychedelic Studies.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_maps_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Multidisciplinary Association fo…

`social.usnonprofit_maps_search.search` · `GET /search` · passed 3/3 live tests, ~2080 ms

Search all news and pages on the official website of Multidisciplinary Association for Psychedelic Studies and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"psychedelics"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_maps_search.search",
  "inputs": {
    "search": "psychedelics",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.org.

