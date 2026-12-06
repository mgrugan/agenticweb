# Catalyst Academy CS

The official website of Catalyst Academy CS (Pittsburgh, PA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://catalystacademy.org
- **API:** https://catalystacademy.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 60s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find pages on the official website of Catalyst Academy CS

`education.usk12_catalystacadem_pages.search` · `GET /pages` · passed 3/3 live tests, ~1226 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Catalyst Academy CS (Pittsburgh, PA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_catalystacadem_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Catalyst Academy CS

`education.usk12_catalystacadem_search.search` · `GET /search` · passed 3/3 live tests, ~1969 ms

Search all news and pages on the official website of Catalyst Academy CS (Pittsburgh, PA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"pittsburgh"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_catalystacadem_search.search",
  "inputs": {
    "search": "pittsburgh",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://catalystacademy.org.

## Not used

- `/posts`: failed live test: HTTP 429

