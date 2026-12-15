# Pure Sudoku

Learn Sudoku techniques with interactive demos and step-by-step hints.

Hosted MCP server `https://mcp.pure-sudoku.app/mcp`, listed in the official MCP registry as `app.pure-sudoku/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look up Sudoku techniques** (`tools.mcp_sudoku_technique_list.get`): Browse the interactive catalog or look up Pure Sudoku's definition, variants, and guide for a category of solving techniques. For "数独里的双强链是什么", call with lang "zh" and focus "双强链". For "What is Sue de Coq?", use focus "Sue de Coq". For a general overview or a question spanning several categories, leave focus unset. For a question about one named technique, such as what XY-Wing is, use sudoku_technique_demo directly unless the user explicitly asks for the catalog.
