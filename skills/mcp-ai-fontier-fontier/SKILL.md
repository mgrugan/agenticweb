# Fontier

Every open-licence font family, each with a sourced yes or no for commercial, web and app use.

Hosted MCP server `https://fontier.ai/mcp`, listed in the official MCP registry as `ai.fontier/fontier`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search fonts** (`tools.fontier_search_fonts.search`): Use this to find fonts for a project: by mood or use ("warm editorial serif", "code", "geometric branding"), category, or licence. uses keeps only fonts whose answer is a plain yes for every use listed, e.g. ["commercial","web","app"]. For "which font loads fastest" pass sort "size" (lightest first by the WOFF2 bytes a phone downloads for Latin Regular and Bold from the font's own CDN) and text_only true (sans, serif or mono text faces, no themed or script faces). Every word must match; when no font matches them all, the fonts matching the most words come back and match.all is false with a not
- **Best fonts for a use** (`tools.fontier_best_fonts_for_use.get`): Use this when someone asks for the best font for a resume, tattoo, logo, wedding, handwriting, email, dyslexia, ui ("best font for a resume", "a tattoo script", "a logo font I can trademark", "wedding invitation fonts", "a handwriting font", "a font for my newsletter", "a font for a reader with dyslexia"). Returns our picks with why, then the most used fonts of each style ranked and measured for that use, every one a plain yes for commercial use: resume: characters per line at 11 pt on US Letter and the size that looks as big as Arial 11 pt, plus the free twins of Calibri, Cambria, Arial and T
