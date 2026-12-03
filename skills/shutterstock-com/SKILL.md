# Shutterstock API Explorer

The Shutterstock API provides access to Shutterstock's library of media, as well as information about customers' accounts and the contributors that provide the media.

- **Category:** media
- **Website:** https://shutterstock.com
- **API:** https://api.shutterstock.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Echo text

`media.shutterstock_test.search` · `GET /v2/test` · passed 3/3 live tests, ~26 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `text` | no | string |  |

Example:

```json
{
  "action": "media.shutterstock_test.search",
  "inputs": {}
}
```

### Validate input

`media.shutterstock_test.get` · `GET /v2/test/validate` · passed 3/3 live tests, ~113 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | integer | `123` |
| `tag` | no | array |  |

Example:

```json
{
  "action": "media.shutterstock_test.get",
  "inputs": {
    "id": 123
  }
}
```

## Site map

Crawled 1 page(s) on https://shutterstock.com.

## Not used

- `/v2/ai/audio/descriptors`: requires authentication
- `/v2/ai/audio/instruments`: requires authentication
- `/v2/ai/audio/renders`: requires authentication
- `/v2/audio`: requires authentication
- `/v2/audio/collections`: requires authentication
- `/v2/audio/collections/{id}`: requires authentication
- `/v2/audio/collections/{id}/items`: requires authentication
- `/v2/audio/genres`: requires authentication
- `/v2/audio/instruments`: requires authentication
- `/v2/audio/licenses`: requires authentication
- `/v2/audio/moods`: requires authentication
- `/v2/audio/search`: requires authentication
- `/v2/audio/{id}`: requires authentication
- `/v2/catalog/collections`: requires authentication
- `/v2/catalog/search`: requires authentication
- …and 35 more

