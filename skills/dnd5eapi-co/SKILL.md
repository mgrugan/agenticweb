# D&D 5e

# Introduction Welcome to the dnd5eapi, the Dungeons & Dragons 5th Edition API! This documentation should help you familiarize yourself with the resources available and how to consume them with HTTP requests. Read through the getting started section before you dive in. Most of your problems should b

- **Category:** data
- **Website:** https://github.com/5e-bits
- **API:** https://www.dnd5eapi.co
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get all resource URLs

`data.dnd5eapi_common.get` · `GET /api` · passed 3/3 live tests, ~119 ms

Making a request to the API's base URL returns an object containing available endpoints.

Example:

```json
{
  "action": "data.dnd5eapi_common.get",
  "inputs": {}
}
```

### Get list of monsters with optional filtering

`data.dnd5eapi_monsters.list` · `GET /api/monsters` · passed 3/3 live tests, ~137 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `challenge_rating` | no | array |  |

Example:

```json
{
  "action": "data.dnd5eapi_monsters.list",
  "inputs": {}
}
```

### Get list of spells with optional filtering

`data.dnd5eapi_spells.list` · `GET /api/spells` · passed 3/3 live tests, ~176 ms

Get list of spells with optional filtering.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `level` | no | array |  |
| `school` | no | array |  |

Example:

```json
{
  "action": "data.dnd5eapi_spells.list",
  "inputs": {}
}
```

### Get an ability score by index

`data.dnd5eapi_character_data.get` · `GET /api/ability-scores/{index}` · passed 3/3 live tests, ~125 ms

# Ability Score Represents one of the six abilities that describes a creature's physical and mental characteristics. The three main rolls of the game - the ability check, the saving throw, and the attack roll - rely on the ability scores. [[SRD p76](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=76)]

| Input | Required | Type | Tested with |
|---|---|---|---|
| `index` | yes | string (cha, con, dex, int, str, …) | `"cha"` |

Example:

```json
{
  "action": "data.dnd5eapi_character_data.get",
  "inputs": {
    "index": "cha"
  }
}
```

### Get an alignment by index

`data.dnd5eapi_character_data2.get` · `GET /api/alignments/{index}` · passed 3/3 live tests, ~118 ms

# Alignment A typical creature in the game world has an alignment, which broadly describes its moral and personal attitudes. Alignment is a combination of two factors: one identifies morality (good, evil, or neutral), and the other describes attitudes toward society and order (lawful, chaotic, or neutral). Thus, nine distinct alignments define the possible combinations.[[SRD p58](https://media.wiz

| Input | Required | Type | Tested with |
|---|---|---|---|
| `index` | yes | string (chaotic-neutral, chaotic-evil, chaotic-good, lawful-neutral, lawful-evil, …) | `"chaotic-neutral"` |

Example:

```json
{
  "action": "data.dnd5eapi_character_data2.get",
  "inputs": {
    "index": "chaotic-neutral"
  }
}
```

### Get a background by index

`data.dnd5eapi_character_data3.get` · `GET /api/backgrounds/{index}` · passed 3/3 live tests, ~193 ms

# Background Every story has a beginning. Your character's background reveals where you came from, how you became an adventurer, and your place in the world. Choosing a background provides you with important story cues about your character's identity. [[SRD p60](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=60)] _Note:_ acolyte is the only background included in the SRD.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `index` | yes | string (acolyte) | `"acolyte"` |

Example:

```json
{
  "action": "data.dnd5eapi_character_data3.get",
  "inputs": {
    "index": "acolyte"
  }
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 4 (1 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

