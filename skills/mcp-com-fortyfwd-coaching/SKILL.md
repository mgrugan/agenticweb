# Forty Forward Coaching

Forty Forward coaching for women 35+: Ask Elle perimenopause answers, program facts, how to apply.

Hosted MCP server `https://mcp.fortyfwd.com/mcp`, listed in the official MCP registry as `com.fortyfwd/coaching`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Ask Elle answers by topic** (`tools.coaching_list_answers.get`): List every published Ask Elle question, grouped by topic (perimenopause and your body, food and nutrition, strength training, GLP-1 medications, staying consistent, coaching with Forty Forward). Optionally filter to one topic.
- **Forty Forward program overview** (`tools.coaching_get_program_overview.get`): What Forty Forward is, who it is for and not for, what the 8-week 35+ Metabolic Reset Method includes, the guarantee, and how to get started. Use when a user asks about the coaching, Chris and Elle, or what she would get.
- **Check if Forty Forward fits** (`tools.coaching_check_fit.get`): Give an honest read on whether Forty Forward one-on-one coaching fits a user, from what she has told you. Every field is optional; pass only what she shared. Do not ask for her name, email or health records. The final decision is always made together on a free call with Coach Chris.
- **Start an application** (`tools.coaching_start_application.get`): Give the user her next step to work with Forty Forward: the short video from Chris and Elle, then the application for a free call with Coach Chris. Coaching is application only; there is no checkout. This tool does not submit anything or collect her details; she applies herself.
- **Client reviews** (`tools.coaching_get_client_reviews.get`): Word-for-word Google reviews from Forty Forward clients (first name and last initial), grouped by theme: eating more not less, perimenopause, strength at 50 and 60+, results that last, a real coach, training at home, and worth the investment. Use when a user asks if Forty Forward is legit, what clients say, or whether it works for someone like her.
