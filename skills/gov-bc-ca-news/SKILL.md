# BC Gov News API Service 1.0

News API

- **Category:** data
- **Website:** https://gov.bc.ca
- **API:** https://news.api.gov.bc.ca
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Returns the top level content for the home page

`data.gov_bc_ca_news_home.get` · `GET /api/Home` · passed 3/3 live tests, ~428 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `api-version` | yes | string | `"1.0"` |

Example:

```json
{
  "action": "data.gov_bc_ca_news_home.get",
  "inputs": {
    "api-version": "1.0"
  }
}
```

### Get all ministries

`data.gov_bc_ca_news_ministries.list` · `GET /api/Ministries` · passed 3/3 live tests, ~806 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `api-version` | yes | string | `"1.0"` |

Example:

```json
{
  "action": "data.gov_bc_ca_news_ministries.list",
  "inputs": {
    "api-version": "1.0"
  }
}
```

### Get all resource links

`data.gov_bc_ca_news_resourcelinks.list` · `GET /api/ResourceLinks` · passed 3/3 live tests, ~659 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `api-version` | yes | string | `"1.0"` |

Example:

```json
{
  "action": "data.gov_bc_ca_news_resourcelinks.list",
  "inputs": {
    "api-version": "1.0"
  }
}
```

### Get all Sectors

`data.gov_bc_ca_news_sectors.list` · `GET /api/Sectors` · passed 3/3 live tests, ~419 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `api-version` | yes | string | `"1.0"` |

Example:

```json
{
  "action": "data.gov_bc_ca_news_sectors.list",
  "inputs": {
    "api-version": "1.0"
  }
}
```

### Get all Slides

`data.gov_bc_ca_news_slides.list` · `GET /api/Slides` · passed 3/3 live tests, ~896 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `api-version` | yes | string | `"1.0"` |

Example:

```json
{
  "action": "data.gov_bc_ca_news_slides.list",
  "inputs": {
    "api-version": "1.0"
  }
}
```

### Get all Tags

`data.gov_bc_ca_news_tags.list` · `GET /api/Tags` · passed 3/3 live tests, ~951 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `api-version` | yes | string | `"1.0"` |

Example:

```json
{
  "action": "data.gov_bc_ca_news_tags.list",
  "inputs": {
    "api-version": "1.0"
  }
}
```

## Site map

Crawled 1 page(s) on https://gov.bc.ca.
Forms found: 1 (0 search).

## Not used

- `/api/Ministries/{key}`: requires credential parameter key
- `/api/Ministries/{key}/Minister`: requires credential parameter key
- `/api/Newsletters/Images/{guid}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/Newsletters/{newsletterKey}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/Newsletters/{newsletterKey}/Editions/{editionKey}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/Newsletters/{newsletterKey}/Editions/{editionKey}/Articles/{articleKey}`: needs too many specific identifiers
- `/api/Posts/Keys/{indexKind}/{indexKey}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/Posts/Keys/{reference}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/Posts/Latest/{indexKind}/{indexKey}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/Posts/LatestMediaUri/{mediaType}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/Posts/{key}`: requires credential parameter key
- `/api/Sectors/{key}`: requires credential parameter key
- `/api/Services/{key}`: requires credential parameter key
- `/api/Slides/{id}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/Tags/{key}`: requires credential parameter key
- …and 5 more

