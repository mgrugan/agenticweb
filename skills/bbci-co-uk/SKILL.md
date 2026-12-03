# BBC iPlayer Business Layer

The definitive iPlayer API.

- **Category:** media
- **Website:** http://developer.bbc.co.uk/
- **API:** https://ibl.api.bbci.co.uk/ibl/v1
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get schema

`media.bbci_metadata.get` · `GET /schema/ibl.json` · passed 3/3 live tests, ~61 ms

Example:

```json
{
  "action": "media.bbci_metadata.get",
  "inputs": {}
}
```

### Get categories

`media.bbci_categories.list` · `GET /categories` · passed 3/3 live tests, ~17 ms

Get the list of all the categories in TV & iPlayer.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lang` | yes | string (en, cy, ga, gd, pi) | `"en"` |

Example:

```json
{
  "action": "media.bbci_categories.list",
  "inputs": {
    "lang": "en"
  }
}
```

### List all the channels

`media.bbci_channels.list` · `GET /channels` · passed 3/3 live tests, ~8 ms

Get the list of all the channels TV & iPlayer.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `region` | no | string |  |
| `lang` | yes | string (en, cy, ga, gd, pi) | `"en"` |

Example:

```json
{
  "action": "media.bbci_channels.list",
  "inputs": {
    "lang": "en"
  }
}
```

### List all regions

`media.bbci_regions.list` · `GET /regions` · passed 3/3 live tests, ~6 ms

Get the list of all the regions TV & iPlayer.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lang` | yes | string (en, cy, ga, gd, pi) | `"en"` |

Example:

```json
{
  "action": "media.bbci_regions.list",
  "inputs": {
    "lang": "en"
  }
}
```

## Site map

Crawled 0 page(s) on http://developer.bbc.co.uk.

## Not used

- `/atoz/{letter}/programmes`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/categories/{category}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/categories/{category}/episodes`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/categories/{category}/highlights`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/categories/{category}/programmes`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/channels/{channel}/broadcasts`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/channels/{channel}/highlights`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/channels/{channel}/programmes`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/channels/{channel}/schedule/{date}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/clips/{pid}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/episodes/{pid}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/episodes/{pid}/next`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/episodes/{pid}/postrolls`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/episodes/{pid}/prerolls`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/episodes/{pid}/recommendations`: needs inputs we can't fill without guessing (e.g. a record ID)
- …and 11 more

