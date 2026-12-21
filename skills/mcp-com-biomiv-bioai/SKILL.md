# Biomiv BioAI

Health research agent: diets engineered for a condition, cited research, live trials. No key.

Hosted MCP server `https://biomiv.com/mcp/v1`, listed in the official MCP registry as `com.biomiv/bioai`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Research News** (`tools.bioai_get_research_news.search`): The latest breakthroughs in health, medicine, biology, biotech and pharma, read every 30 minutes from science newsrooms, peer-reviewed journals and drug regulators: each story with its field, what it reports (approval, trial result, a first, new finding), a 0-1 breakthrough score, the drugs, genes, proteins, foods, nutrients and conditions it names, and the connections between them that no curated database holds yet. Free, no account needed. Research information, not medical advice.
- **Connect The Dots** (`tools.bioai_connect_the_dots.get`): Walk the Biomiv interaction network of genes, proteins, enzymes, biochemicals, plant compounds, drug compounds, pathways and conditions. One name: its known links (each with its relation and source), the enzymes before and after it in metabolism, and its hidden leads (records two known links away that no source links directly). Two names: the chains of known links between them. Free, no account needed. Research information, not medical advice.
- **How Is It Made** (`tools.bioai_how_is_it_made.get`): How an organism MAKES a compound. The reactions on record that make it (Rhea), nearest first, back to the precursor the route starts from, each step with its equation and the enzymes UniProt assigns to it -- the human proteome and every reviewed plant and fungal enzyme, each linked to the organism it is on record in. Name an organism as well and each step says whether an enzyme of that organism is on record for it, and the steps where none is come back as gaps: known chemistry nothing in that organism has been assigned to. A gap is where to look, not a finding. Free, no account needed. Researc
