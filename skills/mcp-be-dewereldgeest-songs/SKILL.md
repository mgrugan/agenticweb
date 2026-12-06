# de Wereldgeest: songs and booking

Songs of de Wereldgeest, artist and dj, and how to ask for a booking. Read only.

Hosted MCP server `https://dewereldgeest.be/mcp`, listed in the official MCP registry as `be.dewereldgeest/songs`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **The songs of de Wereldgeest** (`tools.songs_list_songs.get`): Every song that is published on the site: title, language (Dutch or English), duration and a link to listen (the song page and the audio file). Filter by language.
- **Who de Wereldgeest is** (`tools.songs_about.get`): One paragraph on de Wereldgeest (artist and dj), what a booking brings (a set for the night and songs for and about the event) and the links of the site.
- **How to book de Wereldgeest** (`tools.songs_how_to_book.get`): The booking question as the site asks it: which details the form wants (date, place, kind of evening, guests, name, email), where the form is, what happens with the data and that no price is shown up front. The tool does not send a request; the person fills in the form on the site.
