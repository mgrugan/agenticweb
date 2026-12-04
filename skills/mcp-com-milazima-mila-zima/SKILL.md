# Mila Zima

Mila Zima: her look, the rules, ready prompts, pictures, songs and films.

Hosted MCP server `https://milazima.com/mcp`, listed in the official MCP registry as `com.milazima/mila-zima`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Who Mila Zima is and how she looks** (`tools.mila_zima_get_character.get`): The fixed description of Mila Zima: face, figure, hair, ring, colours, voice, wardrobe, and the reference pictures to give an image model. Read this before generating her.
- **The rules for using her** (`tools.mila_zima_get_rules.get`): What Mila Zima will not do, the words to keep out of prompts, and the terms of use: fan use is free with an AI label, commercial use needs permission, which uses to ask about first. Read it once per session; build_prompt and check_prompt apply the same rules for you.
- **Check a prompt against her rules** (`tools.mila_zima_check_prompt.get`): Use this on any prompt you wrote yourself or edited after build_prompt, before you send it to an image or video model. It scans the text for words that pull the picture away from her look and for scenes she is never put in. Returns ok=true when the text is clean; otherwise found lists each word with the reason, and she_will_not repeats the rules it comes from. It reads text only and changes nothing.
- **Her pictures** (`tools.mila_zima_list_pictures.get`): The published pictures of her current look, each with a direct address, size and a one-line description of what it shows. Use it to pick a reference or to show someone what she looks like; use build_prompt to make a new picture.
- **Her songs** (`tools.mila_zima_list_songs.get`): Her released songs with where to hear each one, plus the style text for making a demo in her sound with a music model and the address for sending her lyrics. The recordings themselves are not included and are not for re-release.
- **Her films** (`tools.mila_zima_list_films.get`): Her music films: page, YouTube address, film file, length and number of shots. Use get_film_shots with a film id from this list to see how one was made.
