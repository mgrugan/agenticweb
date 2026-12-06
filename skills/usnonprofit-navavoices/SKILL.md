# NAVA: National Association of Voice Actors

The official website of NAVA: National Association of Voice Actors: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://navavoices.org
- **API:** https://navavoices.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from NAVA: National Association of Voice Actors

`social.usnonprofit_navavoic_news.search` · `GET /posts` · passed 3/3 live tests, ~2426 ms

Latest news, announcements and notices published on the official website of NAVA: National Association of Voice Actors, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_navavoic_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of NAVA: National Association of Voice Actors

`social.usnonprofit_navavoic_pages.search` · `GET /pages` · passed 3/3 live tests, ~1589 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of NAVA: National Association of Voice Actors.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_navavoic_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://navavoices.org.

## Not used

- `/search`: failed live test: empty list

