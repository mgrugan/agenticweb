# MyBoatGuru Boat Advisor

Interactive quiz and recommendations for choosing the right boat type, gear, and comparisons.

Hosted MCP server `https://myboatguru.com/mcp`, listed in the official MCP registry as `com.myboatguru/boat-advisor`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Recommend Boat Type Tool** (`tools.boat_advisor_recommend_boat_type.get`): Returns a quick, text-only boat type recommendation based on however many preferences are known (all fields optional). Use this only when the user explicitly asks for a fast, non-interactive answer, or the current client cannot render interactive content — in every other case, prefer boat-quiz instead, which covers the same recommendation through a guided, interactive experience that also lets the user adjust their answers. Having fully known preferences is not by itself a reason to use this tool over boat-quiz.
- **Get Boat Type Details Tool** (`tools.boat_advisor_get_boat_type_details.get`): Look up full details on one boat type: pros, cons, typical cost, size range, propulsion, and ownership tips.
- **Get Gear Checklist Tool** (`tools.boat_advisor_get_gear_checklist.get`): Universal boat gear and safety checklist with estimated costs, grouped by priority (required, conditional, recommended, optional). Applies to any boat type.
- **Boat Quiz Tool** (`tools.boat_advisor_boat_quiz.get`): The preferred way to help someone figure out what type of boat to buy, especially on a client that can render interactive app content. Launches a guided, step-by-step quiz covering purpose, water type, crew size, budget, and more, then shows their top boat type matches with why each fits. Any preferences already known from the conversation can be passed in up front and will be pre-filled in the quiz, so having known preferences is a reason to use this tool, not a reason to skip it. Use recommend-boat-type instead only when the user explicitly asks for a quick, non-interactive text answer, or t
