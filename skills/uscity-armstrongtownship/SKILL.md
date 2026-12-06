# Armstrong Township

The official website of Armstrong Township: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://armstrongtownship.org
- **API:** https://armstrongtownship.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Armstrong Township

`government.uscity_armstrongtown_news.search` · `GET /posts` · passed 3/3 live tests, ~1747 ms

Latest news, announcements and notices published on the official website of Armstrong Township, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_armstrongtown_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Armstrong Township

`government.uscity_armstrongtown_pages.search` · `GET /pages` · passed 3/3 live tests, ~1061 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Armstrong Township.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_armstrongtown_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Armstrong Township

`government.uscity_armstrongtown_search.search` · `GET /search` · passed 3/3 live tests, ~1016 ms

Search all news and pages on the official website of Armstrong Township and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"numbers"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_armstrongtown_search.search",
  "inputs": {
    "search": "numbers",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://armstrongtownship.org.

