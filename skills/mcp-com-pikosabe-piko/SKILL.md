# Piko

Search real offers and providers on Piko, mostly in Paraguay today, and draft a listing.

Hosted MCP server `https://pikosabe.com/mcp`, listed in the official MCP registry as `com.pikosabe/piko`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Piko** (`search.piko_search.search`): Searches the Piko marketplace in one country, by meaning and by exact words. Returns at most 5 providers or 10 listings from real accounts, ordered by relevance, each with its pikosabe.com link. Listings that are job openings or job seekers' offers carry a job field with the working arrangement and the pay when stated. A count of 0 means no listing matches these terms; when the whole market has no listing yet, the result carries a market field that says so and names the markets that have listings. Results carry no phone number: contact happens on the pikosabe.com page of the listing or profile
