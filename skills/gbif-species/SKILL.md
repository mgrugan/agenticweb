# GBIF Biodiversity

The Global Biodiversity Information Facility: look up any plant or animal species and find where it has been observed.

- **Category:** science
- **Website:** https://techdocs.gbif.org/en/openapi/
- **API:** https://api.gbif.org
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Identify a species by its scientific or common name

`science.gbif_species_species.get` · `GET /v1/species/match` · passed 3/3 live tests, ~131 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"Puma concolor"` |

Example:

```json
{
  "action": "science.gbif_species_species.get",
  "inputs": {
    "name": "Puma concolor"
  }
}
```

### Recorded sightings of a species in a country

`science.gbif_species_occurrences.get` · `GET /v1/occurrence/search` · passed 3/3 live tests, ~283 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `scientificName` | yes | string | `"Ursus arctos"` |
| `country` | no | string |  |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "science.gbif_species_occurrences.get",
  "inputs": {
    "scientificName": "Ursus arctos",
    "limit": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://techdocs.gbif.org.

