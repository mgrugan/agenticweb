# Asymptomatic Lab — Trial Failure Autopsy Atlas

3,217 AI-adjudicated trial autopsies across 7 mechanism pillars with Open Targets & OpenFDA FAERS

Hosted MCP server `https://asymptomaticlab.com/mcp`, listed in the official MCP registry as `com.asymptomaticlab/trial-atlas`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Trial Autopsies** (`tools.trial_atlas_search_trial_autopsies.search`): Search the AI-adjudicated trial-autopsy atlas across all seven mechanism pillars (GLP-1, SGLT2, senolytic, metabolic insulin-sensitizer, vascular-neuro, neuroinflammation/microglia and mitochondrial/synaptic neuroprotection trials in Alzheimer's disease and vascular aging) by full text and fixed-schema classification axes. Returns trial summaries with outcome driver, hypothesis status and model-generated design note (not advice).
- **List trials flagged as stopped or design-limited** (`tools.trial_atlas_find_salvageable_trials.search`): List trials that software classified as design-limited (VIABLE_WITH_TRIAL_REDESIGN rows) and, optionally, as operational (non-biological) stops, ordered by indication relevance and classification confidence, each with its model-generated design note (not advice). Labels are software-assigned; not a recommendation to run a trial. Falsified rows, off-pillar rows, extension studies and rows stopped because a parent study failed are excluded.
- **Get Mechanism Scorecard** (`tools.trial_atlas_get_mechanism_scorecard.get`): Cross-tabulated scorecard per mechanism pillar (hypothesis status, primary driver, outcome category, target verdict, CNS exposure, genetic tier) with software-generated pillar summaries and methodology caveats.
