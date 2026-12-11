# Where the lists of organisations come from

Every list names organisations and their own official websites, taken from sources whose terms allow commercial
use. Only the organisation's name, its website and its number in the source are kept; no contact details.

| List | Source | Terms |
|---|---|---|
| 1 to 4 | Wikidata official-website records | CC0 |
| 5 | Register of Charities, Charity Commission for England and Wales (registered charities with income of £25,000 or more) | Open Government Licence v3.0. Contains public sector information licensed under the Open Government Licence v3.0. |
| 5 | ACNC Charity Register, Australian Charities and Not-for-profits Commission (medium and large charities) | CC BY 3.0 AU. Source: Australian Charities and Not-for-profits Commission. |
| 5 | Research Organization Registry (active organisations) | CC0 |

Websites hosted on someone else's domain (social networks, site builders, shared church or parish platforms) are
left out, as is any website already checked in an earlier list.

## News feeds

The same lists are checked a second time for organisations that have no open search interface but publish a news
feed (RSS or Atom) on their own website (`pnpm agent feed-discover`, results in `seeds/feeds.json`). The feed address
is taken from the organisation's own home page; nothing is guessed. Earlier lists are read back from this
repository's history by the workflow `.github/workflows/site-agent-feeds.yml`.

## Overture Maps places

Organisations for the places run (`.github/workflows/site-agent-places.yml`) come from the Overture Maps Foundation
places data (overturemaps.org). The places theme is published under CDLA Permissive 2.0, Apache 2.0 (Foursquare,
Copyright 2024 Foursquare Labs, Inc.) and CC0 1.0 (AllThePlaces), depending on the source; it contains no
OpenStreetMap data. The list is built by `overture-places.py` and is not kept in this repository.
