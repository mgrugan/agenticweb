# First National Bank of South Padre Island

The official website of First National Bank of South Padre Island (South Padre Island, TX): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://fnbspi.com
- **API:** https://fnbspi.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from First National Bank of South Padre Island

`finance.usbank_fnbspi_news.search` · `GET /posts` · passed 3/3 live tests, ~707 ms

Latest news, announcements and notices published on the official website of First National Bank of South Padre Island (South Padre Island, TX), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_fnbspi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of First National Bank of South Padre Island

`finance.usbank_fnbspi_pages.search` · `GET /pages` · passed 3/3 live tests, ~728 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of First National Bank of South Padre Island (South Padre Island, TX).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_fnbspi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of First National Bank of South Pad…

`finance.usbank_fnbspi_search.search` · `GET /search` · passed 3/3 live tests, ~2054 ms

Search all news and pages on the official website of First National Bank of South Padre Island (South Padre Island, TX) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_fnbspi_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fnbspi.com.

