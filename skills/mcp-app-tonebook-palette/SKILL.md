# Tonebook Palette

Choose a palette, compare digital colors and create portable outfit, event or packing boards.

Hosted MCP server `https://tonebook-muse-mcp-staging.vercel.app/api/openai-mcp-v1`, listed in the official MCP registry as `app.tonebook/palette`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get palette quiz choices** (`tools.palette_get_quiz_questions.get`): Return Tonebook’s eight categorical self-assessment questions. Ask for the user’s own choices; do not infer choices from a photo or conversation history. No account, photo or payment is needed.
- **Score a palette self-assessment** (`tools.palette_score_color_quiz.get`): Use eight explicit user-selected answers to suggest a 12-color starting palette and adjacent option. Uncertain or conflicting preferences prompt clarification. The versioned result is unconfirmed guidance, not a diagnosis. It never overwrites a confirmed palette.
