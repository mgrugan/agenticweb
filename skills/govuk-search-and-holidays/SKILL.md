# GOV.UK Search and Bank Holidays

Search everything the UK government publishes (guidance, news, consultations, sanctions notices) and get the official list of UK bank holidays for settlement calendars.

- **Category:** business
- **Website:** https://docs.publishing.service.gov.uk/repos/search-api/using-the-search-api.html
- **API:** https://www.gov.uk
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### UK bank holidays for England and Wales, Scotland and Northern Ireland

`business.govuk_search_and_hol_holidays.get` · `GET /bank-holidays.json` · passed 3/3 live tests, ~229 ms

Example:

```json
{
  "action": "business.govuk_search_and_hol_holidays.get",
  "inputs": {}
}
```

### Search GOV.UK publications

`business.govuk_search_and_hol_regulation.search` · `GET /api/search.json` · passed 3/3 live tests, ~302 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"money laundering"` |
| `count` | no | integer | `3` |
| `filter_organisations` | no | string |  |
| `order` | no | string |  |

Example:

```json
{
  "action": "business.govuk_search_and_hol_regulation.search",
  "inputs": {
    "q": "money laundering",
    "count": 3
  }
}
```

### Profile of a UK government organisation

`business.govuk_search_and_hol_organisations.get` · `GET /api/content/government/organisations/{slug}` · passed 3/3 live tests, ~315 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `slug` | yes | string | `"hm-treasury"` |

Example:

```json
{
  "action": "business.govuk_search_and_hol_organisations.get",
  "inputs": {
    "slug": "hm-treasury"
  }
}
```

## Site map

Crawled 3 page(s) on https://docs.publishing.service.gov.uk.
Forms found: 3 (3 search).

