# FixMyEPUB

Send to Kindle troubleshooting, EPUBCheck error help, Kindle EPUB limits and fixed-layout code.

Hosted MCP server `https://fixmyepub.com/mcp`, listed in the official MCP registry as `com.fixmyepub/kindle-epub`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find the right EPUB fix** (`developer.kindle_epub_find_epub_fix.search`): Given a Kindle or EPUB problem (rejected by Send to Kindle, no cover, want a new cover, file too large, wrong title or author, validate before sending, convert a MOBI or AZW3 to EPUB, merge several EPUBs into one, or edit chapter text), returns the FixMyEPUB tool that fixes it, whether it is free, and a link. The tools run in the reader's browser; the repaired book is kept for 7 days for support, the other tools never upload it.
- **Kindle EPUB limits and requirements** (`developer.kindle_epub_kindle_epub_limits.get`): Facts about sending EPUB files to Kindle: size limits per route, cover requirements, DRM, and what Kindle reads from the EPUB (title, author, cover metadata).
- **Generate fixed-layout EPUB code** (`developer.kindle_epub_generate_fixed_layout_code.get`): Generates EPUB 3 fixed-layout (pre-paginated) package metadata, the XHTML viewport tag and page CSS for a page size in pixels.
