# Fingertips Public Health Data (England)

Public health indicators for English areas: list area types and areas, read what an indicator means, and get the latest values for every area in a profile.

- **Category:** health
- **Website:** https://fingertips.phe.org.uk/api
- **API:** https://fingertips.phe.org.uk
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List area types

`health.ohid_fingertips_areas.list` · `GET /api/area_types` · passed 3/3 live tests, ~267 ms

Example:

```json
{
  "action": "health.ohid_fingertips_areas.list",
  "inputs": {}
}
```

### List health profiles and their indicator groups

`health.ohid_fingertips_indicators.list` · `GET /api/profiles` · passed 3/3 live tests, ~333 ms

Example:

```json
{
  "action": "health.ohid_fingertips_indicators.list",
  "inputs": {}
}
```

### Get the definition and source of indicators

`health.ohid_fingertips_indicators.get` · `GET /api/indicator_metadata/by_indicator_id` · passed 3/3 live tests, ~224 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `indicator_ids` | yes | string | `"90366"` |

Example:

```json
{
  "action": "health.ohid_fingertips_indicators.get",
  "inputs": {
    "indicator_ids": "90366"
  }
}
```

### List the areas of an area type

`health.ohid_fingertips_areas.get` · `GET /api/areas/by_area_type` · passed 3/3 live tests, ~118 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `area_type_id` | yes | integer | `6` |

Example:

```json
{
  "action": "health.ohid_fingertips_areas.get",
  "inputs": {
    "area_type_id": 6
  }
}
```

### Get the latest values of a profile's indicators for all areas

`health.ohid_fingertips_indicators2.list` · `GET /api/latest_data/all_indicators_in_profile_group_for_child_areas` · passed 3/3 live tests, ~347 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `profile_id` | yes | integer | `19` |
| `group_id` | yes | integer | `1938132696` |
| `area_type_id` | yes | integer | `6` |
| `parent_area_code` | yes | string | `"E92000001"` |

Example:

```json
{
  "action": "health.ohid_fingertips_indicators2.list",
  "inputs": {
    "profile_id": 19,
    "group_id": 1938132696,
    "area_type_id": 6,
    "parent_area_code": "E92000001"
  }
}
```

## Site map

Crawled 1 page(s) on https://fingertips.phe.org.uk.
Forms found: 1 (0 search).

