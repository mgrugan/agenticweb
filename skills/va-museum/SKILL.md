# V&A Museum Collections

Search over a million objects of art, design, fashion and advertising from London's Victoria and Albert Museum, with images.

- **Category:** media
- **Website:** https://developers.vam.ac.uk/guide/v2/welcome.html
- **API:** https://api.vam.ac.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the V&A collection

`media.va_museum_art.search` · `GET /v2/objects/search` · passed 3/3 live tests, ~318 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"poster"` |
| `page_size` | no | integer | `3` |

Example:

```json
{
  "action": "media.va_museum_art.search",
  "inputs": {
    "q": "poster",
    "page_size": 3
  }
}
```

### Full record of one object

`media.va_museum_art.get` · `GET /v2/object/{systemNumber}` · passed 3/3 live tests, ~110 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `systemNumber` | yes | string | `"O1275009"` |

Example:

```json
{
  "action": "media.va_museum_art.get",
  "inputs": {
    "systemNumber": "O1275009"
  }
}
```

## Site map

Crawled 0 page(s) on https://developers.vam.ac.uk.

