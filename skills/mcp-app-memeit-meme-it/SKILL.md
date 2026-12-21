# meme it

Identify meme formats and read verified public records from meme it.

Hosted MCP server `https://memeit.app/mcp`, listed in the official MCP registry as `app.memeit/meme-it`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Identify a meme format** (`tools.meme_it_identify_meme.get`): Identify a meme format from its name, a name it is also called by, its famous line, or a plain description of the picture (who is in it, what they are doing, a line from it). Returns the identified format with its meme it record URL, or — when more than one format could be it — the ranked candidates without picking between them, or an honest statement that meme it has no matching record. Read-only; public data only.
- **Read a meme format's record** (`tools.meme_it_get_format.get`): Read the public record of one meme format: what it is, where it came from, its earliest known instance (stated as earliest known, never an overclaimed origin), how it spread, its famous line, its sources, and whether meme it has confirmed the record or is still researching it. The answer carries the record's meme it URL. If the name matches more than one format, the candidates are returned instead of a guess. Read-only; public data only.
- **Get a format's blank template** (`tools.meme_it_get_template.get`): Get the making door for one meme format: the link to its meme it template page, where the clean blank can be captioned and a meme made, plus the blank's dimensions and caption shape. If the name matches more than one format, the candidates are returned instead of a guess. Read-only; public data only.
