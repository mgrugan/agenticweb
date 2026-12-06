# FontKind AI

Restore personal handwriting from a photo into TTF, create style fonts, and refine with AI editing.

Hosted MCP server `https://font.handwriting-ai.com/mcp`, listed in the official MCP registry as `com.handwriting-ai.font/fontkind-mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Analyze Handwriting Sample Character Coverage** (`tools.fontkind_mcp_analyze_handwriting_sample_c.get`): Check which characters from a handwriting photo's text appear in FontKind AI's 95-character ASCII font set. Shows which characters will be restored directly from your photo sample and which missing characters will be completed in a matching style — no printed grid template sheet required.
- **Estimate FontKind AI Credits & Pricing** (`tools.fontkind_mcp_estimate_fontkind_credits.get`): Calculate transparent credit usage for FontKind AI workflows: photo-based handwriting restoration, text-description font creation, style reference image creation, and character-level AI font editing.
- **Get TTF Font Installation & Usage Guide** (`tools.fontkind_mcp_get_ttf_install_and_usage_gu.get`): Get installation, commercial-use, and cross-app usage guidance for TTF fonts exported from FontKind AI (Microsoft Word, Cricut Design Space, Canva, Figma, macOS/Windows, and same-account use in Handwriting AI).
