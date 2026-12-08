# Whitney Museum of American Art

Browse the Whitney Museum's collection of twentieth-century and contemporary American art: artists, artworks and exhibitions.

- **Category:** media
- **Website:** https://whitney.org/about/website/api
- **API:** https://whitney.org
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List artists in the Whitney collection

`media.us_whitney_museum_art.list` · `GET /api/artists` · passed 3/3 live tests, ~160 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | no | integer |  |

Example:

```json
{
  "action": "media.us_whitney_museum_art.list",
  "inputs": {}
}
```

### List artworks in the Whitney collection

`media.us_whitney_museum_art2.list` · `GET /api/artworks` · passed 3/3 live tests, ~321 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | no | integer |  |

Example:

```json
{
  "action": "media.us_whitney_museum_art2.list",
  "inputs": {}
}
```

### List Whitney exhibitions

`media.us_whitney_museum_art3.list` · `GET /api/exhibitions` · passed 3/3 live tests, ~387 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | no | integer |  |

Example:

```json
{
  "action": "media.us_whitney_museum_art3.list",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://whitney.org.
Forms found: 6 (3 search).

