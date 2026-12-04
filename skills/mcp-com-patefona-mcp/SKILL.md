# Patefona Literary Broadcasting

24/7 public-domain literary radio, 1948 kinescope TV, Kids 0+ music box & smart-speaker setup.

Hosted MCP server `https://patefona.com/mcp`, listed in the official MCP registry as `com.patefona/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Now Playing on Patefona** (`media.mcp_now_playing.get`): Returns the live track on Radio I (EU or World pre-1926 recordings), Radio II / TV 1948 late-1940s KVN-49 kinescope, and the current deterministic literary broadcast slot (book, author, chapter, quote, remaining seconds).
- **List Direct Broadcast Streams** (`media.mcp_list_streams.get`): Lists all direct Icecast MP3, HLS AAC/H.264, and .m3u playlist URLs for Patefona (Radio I Valve/Clean/World-PD, Radio II Cinema 1948 Audio, TV 1948 late-1940s KVN-49 Video) with codecs and LUFS loudness.
- **Search Literary Music Archive** (`media.mcp_search_archive.search`): Searches Patefona's admitted recordings and 720 literary book scenes/quotes by author, book title, composer, performer, keyword, decade, or radio programme.
- **Get Broadcast Schedule** (`media.mcp_get_schedule.get`): Returns upcoming deterministic literary broadcast slots and programme blocks over the next N hours.
- **Get Signed Broadcast Receipt (Bernstein run-receipt/v1)** (`media.mcp_get_broadcast_receipt.get`): Returns Patefona's latest (or date-specific) Ed25519-signed Bernstein `run-receipt/v1` broadcast attestation summary, schedule/as-run reconciliation stats, public JWKS URL, and one-click / MCP verification instructions for `https://mcp.bernstein.run`.
- **Verify Daily Broadcast Receipt** (`media.mcp_verify_day_receipt.get`): Verifies a Patefona daily `run-receipt/v1` Merkle journal, LineageSpine v2 chain, and pinned Ed25519 JWK signature on-box, and returns independent remote verification calls for `https://mcp.bernstein.run`.
