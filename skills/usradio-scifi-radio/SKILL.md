# SCIFI.radio

The official website of SCIFI.radio: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://scifi.radio
- **API:** https://scifi.radio/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from SCIFI.radio

`media.usradio_scifi_radio_news.search` · `GET /posts` · passed 3/3 live tests, ~2706 ms

Latest news, announcements and notices published on the official website of SCIFI.radio, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_scifi_radio_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of SCIFI.radio

`media.usradio_scifi_radio_pages.search` · `GET /pages` · passed 3/3 live tests, ~3248 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of SCIFI.radio.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_scifi_radio_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of SCIFI.radio

`media.usradio_scifi_radio_search.search` · `GET /search` · passed 3/3 live tests, ~3134 ms

Search all news and pages on the official website of SCIFI.radio and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"castelluci"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_scifi_radio_search.search",
  "inputs": {
    "search": "castelluci",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://scifi.radio.

