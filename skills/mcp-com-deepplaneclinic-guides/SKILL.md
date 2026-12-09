# Deep Plane Clinic — Dr. Yakup Duman, Istanbul

Search Dr. Yakup Duman's deep plane facelift guides (Istanbul): recovery, risks, cost, travel.

Hosted MCP server `https://deepplaneclinic.com/mcp`, listed in the official MCP registry as `com.deepplaneclinic/guides`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search deep plane facelift guides** (`travel.guides_search_deep_plane_guides.search`): Use this when the user asks a question about a deep plane facelift: the technique and how it compares with SMAS, mini or other lifts, who it suits, men's and secondary (revision) facelifts, recovery, scars, risks from published studies, flying home, costs in other countries, or planning a facelift in Istanbul. Returns the most relevant English guides from deepplaneclinic.com with a short answer and the page link.
- **Get the deep plane facelift price** (`travel.guides_get_price.get`): Use this when the user asks how much a deep plane facelift with Dr. Yakup Duman in Istanbul costs, what the price includes or excludes, or how the deposit and payment work. Give the user's country to get the price in the right currency (US dollars, UK pounds, otherwise euros).
- **Get the 9-day Istanbul program** (`travel.guides_get_program.get`): Use this when the user asks how long they stay in Istanbul, what happens on each day, how many nights are in the hospital and the hotel, when they can fly home, or how long the surgery takes. Returns the 9-day program day by day.
- **Checklist for choosing a surgeon abroad** (`travel.guides_surgeon_checklist.get`): Use this when the user asks how to choose or check a deep plane facelift surgeon abroad or in Turkey: which questions to ask, what credentials and badges prove, red flags, and how to test real experience. Returns the checklist from the site's guide with its sources.
- **About Dr. Yakup Duman** (`travel.guides_about_dr_duman.get`): Use this when the user asks who Dr. Yakup Duman is, about his certification, experience, how many deep plane facelifts he performs, or his DEEPPLANE™ Medical Advisor role. Returns the approved facts and the doctor page link.
- **Start a free written plan** (`travel.guides_start_free_plan.get`): Use this when the user wants a personal assessment, a written plan or their own price, or asks how to contact Dr. Duman. Returns the steps to a free, non-binding written plan, the WhatsApp link and the privacy note. If the user wants to send their photos now, use send_photos_for_free_plan; for a video call, use request_video_call.
