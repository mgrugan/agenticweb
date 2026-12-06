# Huntsville-Madison County Emergency Management Agency

The official website of Huntsville-Madison County Emergency Management Agency (Huntsville, AL): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://madisoncountyalema.gov
- **API:** https://madisoncountyalema.gov/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Huntsville-Madison County Emergency Manage…

`government.usgov_madisoncountya_news.search` · `GET /posts` · passed 3/3 live tests, ~2725 ms

Latest news, announcements and notices published on the official website of Huntsville-Madison County Emergency Management Agency (Huntsville, AL), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_madisoncountya_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Huntsville-Madison County Emergency Man…

`government.usgov_madisoncountya_pages.search` · `GET /pages` · passed 3/3 live tests, ~4594 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Huntsville-Madison County Emergency Management Agency (Huntsville, AL).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_madisoncountya_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Huntsville-Madison County Emerge…

`government.usgov_madisoncountya_search.search` · `GET /search` · passed 3/3 live tests, ~1360 ms

Search all news and pages on the official website of Huntsville-Madison County Emergency Management Agency (Huntsville, AL) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"community"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.usgov_madisoncountya_search.search",
  "inputs": {
    "search": "community",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://madisoncountyalema.gov.

