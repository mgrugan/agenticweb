# Conservatory Lab Charter (District)

The official website of Conservatory Lab Charter (District) (Dorchester, MA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.conservatorylab.org
- **API:** https://www.conservatorylab.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Conservatory Lab Charter (District)

`education.usk12_conservatoryla_news.search` · `GET /posts` · passed 3/3 live tests, ~1918 ms

Latest news, announcements and notices published on the official website of Conservatory Lab Charter (District) (Dorchester, MA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_conservatoryla_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Conservatory Lab Charter (District)

`education.usk12_conservatoryla_pages.search` · `GET /pages` · passed 3/3 live tests, ~5403 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Conservatory Lab Charter (District) (Dorchester, MA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_conservatoryla_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Conservatory Lab Charter (District)

`education.usk12_conservatoryla_search.search` · `GET /search` · passed 3/3 live tests, ~3837 ms

Search all news and pages on the official website of Conservatory Lab Charter (District) (Dorchester, MA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"celebrating"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_conservatoryla_search.search",
  "inputs": {
    "search": "celebrating",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.conservatorylab.org.

