# NASA Image and Video Library

Search NASA's library of space photos, videos and audio, which are generally free to use, and get links to the image files.

- **Category:** media
- **Website:** https://images.nasa.gov/docs/images.nasa.gov_api_docs.pdf
- **API:** https://images-api.nasa.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search NASA images, videos and audio

`media.nasa_image_library_images.search` · `GET /search` · passed 3/3 live tests, ~1088 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"earth"` |
| `media_type` | no | string |  |
| `page_size` | no | integer | `5` |

Example:

```json
{
  "action": "media.nasa_image_library_images.search",
  "inputs": {
    "q": "earth",
    "page_size": 5
  }
}
```

### Download links for all sizes of one item

`media.nasa_image_library_images.get` · `GET /asset/{nasa_id}` · passed 3/3 live tests, ~186 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `nasa_id` | yes | string | `"PIA00342"` |

Example:

```json
{
  "action": "media.nasa_image_library_images.get",
  "inputs": {
    "nasa_id": "PIA00342"
  }
}
```

## Site map

Crawled 1 page(s) on https://images.nasa.gov.

