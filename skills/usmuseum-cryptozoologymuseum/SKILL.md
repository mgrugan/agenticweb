# International Cryptozoology Museum

The official website of International Cryptozoology Museum: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://cryptozoologymuseum.com
- **API:** https://cryptozoologymuseum.com/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find pages on the official website of International Cryptozoology Museum

`places.usmuseum_cryptozoolo_pages.search` · `GET /pages` · passed 3/3 live tests, ~2935 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of International Cryptozoology Museum.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_cryptozoolo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of International Cryptozoology Museum

`places.usmuseum_cryptozoolo_search.search` · `GET /search` · passed 3/3 live tests, ~3579 ms

Search all news and pages on the official website of International Cryptozoology Museum and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"launches"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_cryptozoolo_search.search",
  "inputs": {
    "search": "launches",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cryptozoologymuseum.com.

## Not used

- `/posts`: failed live test: HTTP 403

