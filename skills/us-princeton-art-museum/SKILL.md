# Princeton University Art Museum Collection

Search the Princeton University Art Museum's collection and get full object records with makers, dates, cultures, materials and images.

- **Category:** media
- **Website:** https://data.artmuseum.princeton.edu
- **API:** https://data.artmuseum.princeton.edu
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get one object record

`media.us_princeton_art_mus_art.get` · `GET /objects/{id}` · passed 3/3 live tests, ~133 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `33757` |

Example:

```json
{
  "action": "media.us_princeton_art_mus_art.get",
  "inputs": {
    "id": 33757
  }
}
```

### Search the museum's objects, makers or packages

`media.us_princeton_art_mus_art.search` · `GET /search` · passed 3/3 live tests, ~133 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"monet"` |
| `type` | yes | string | `"artobjects"` |
| `size` | yes | integer | `5` |

Example:

```json
{
  "action": "media.us_princeton_art_mus_art.search",
  "inputs": {
    "q": "monet",
    "type": "artobjects",
    "size": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://data.artmuseum.princeton.edu.

