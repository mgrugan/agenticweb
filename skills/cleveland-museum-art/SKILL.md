# Cleveland Museum of Art Open Access

Search more than 60,000 artworks from the Cleveland Museum of Art, many with high-resolution images released into the public domain (CC0) for free use.

- **Category:** media
- **Website:** https://openaccess-api.clevelandart.org/
- **API:** https://openaccess-api.clevelandart.org
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search artworks, optionally only free-to-use ones with images

`media.cleveland_museum_art_art.search` · `GET /api/artworks/` · passed 3/3 live tests, ~368 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"landscape"` |
| `has_image` | no | integer |  |
| `cc0` | no | integer |  |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "media.cleveland_museum_art_art.search",
  "inputs": {
    "q": "landscape",
    "limit": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://openaccess-api.clevelandart.org.

