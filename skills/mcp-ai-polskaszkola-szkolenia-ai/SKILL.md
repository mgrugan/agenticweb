# Polska Szkoła AI

AI training catalogue for organisations in Poland and the Kompas AI readiness test (Polish).

Hosted MCP server `https://polskaszkola.ai/mcp`, listed in the official MCP registry as `ai.polskaszkola/szkolenia-ai`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **O Polskiej Szkole AI** (`tools.szkolenia_ai_about_psai.get`): Who Polska Szkoła AI is (Polish AI training and consulting company, Wrocław), how it works, how pricing works (no public price list), contact, offer overview, training categories and general FAQ. Content in Polish.
- **Lista szkoleń AI** (`tools.szkolenia_ai_list_trainings.get`): List PSAI's AI trainings for organisations in Poland (closed group trainings, online or on-site). Optional filters: category, format, number of days, free-text search (e.g. "marketing", "liderzy", "ChatGPT", "podstawy"). Returns slug, name, short description, audience, level, duration, formats, page URL and inquiry form URL. Categories: start = Na start; zespol = Zespoły i menedżerowie; narzedzia = Narzędzia AI; marketing = Marketing; zmiana = Liderzy i zmiana; zaaw = Zaawansowani; trener = Trenerzy.
- **Kompas AI: pytania** (`tools.szkolenia_ai_kompas_questions.get`): The 24 questions of Kompas AI, PSAI's free organisational AI-readiness test, each with four answers (values 0-3), plus the question-set version. The full test takes about 7 minutes and is answered by someone who knows the organisation. Content in Polish.
