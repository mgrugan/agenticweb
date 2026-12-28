# Hlasuju.cz

Free live polls and quizzes without sign-up; prepares questionnaire files you can upload.

Hosted MCP server `https://hlasuju.cz/api/mcp`, listed in the official MCP registry as `com.darbujan/hlasuju`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informace o projektu** (`tools.hlasuju_get_project_info.get`): Returns what Hlasuju.cz is, who it is for, its language, data coverage and available tools.
- **Důležité odkazy** (`tools.hlasuju_get_important_links.get`): Returns the main public pages of Hlasuju.cz with absolute URLs and short descriptions.
- **Typy otázek a limity** (`tools.hlasuju_get_question_types.get`): Returns the question types Hlasuju.cz supports and the limits for one poll, such as the number of questions and options.
