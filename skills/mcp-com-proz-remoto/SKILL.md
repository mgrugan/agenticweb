# Remoto interpreting (ProZ.com)

Find interpreters, quote per-minute prices and get start links on Remoto by ProZ.

Hosted MCP server `https://www.proz.com/remoto/api/mcp`, listed in the official MCP registry as `com.proz/remoto`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Remoto services** (`search.remoto_list_services.get`): Remoto's interpreting services — on-demand video/audio, Phone Line (dial-in OPI), scheduled calls, sign language, simultaneous interpreting (RSI) for events, business/agency portal, partner API, pro bono — with who each is for, how it works, how it's billed and a link.
- **Resolve a language name** (`search.remoto_resolve_language.get`): Remoto's language code for a language name, including sign languages. Accepts informal names, aliases, dialects, countries/demonyms and codes ("Farsi", "Tagalog", "Brazilian Portuguese", "Afghan", "ASL", "es") and returns the best matches.
- **Find interpreters** (`search.remoto_find_interpreters.search`): Searches Remoto's public interpreter directory by language pair, specialty (medical, legal…), country, mode, online now and HIPAA agreement on file. Returns a short list of public profile fields: name, languages with per-minute price, specialties, rating, online now, profile link. Headlines are interpreter-written text (marked userWritten).
- **Get a link to start or book** (`search.remoto_get_start_link.get`): A link the person opens to start an on-demand call or book a scheduled one, prefilled with the language pair and/or interpreter. Payment is entered on Remoto's page (card, Apple Pay, Google Pay, PayPal; guests need no account). This tool creates nothing and charges nothing.
- **Search Remoto help** (`search.remoto_search_help.search`): Search Remoto's support articles, FAQ and security/privacy/HIPAA facts (BAA on request, encryption, recordings, payments, GDPR). Returns snippets with source links.
