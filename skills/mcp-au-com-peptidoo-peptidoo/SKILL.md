# Peptidoo

Peptide evidence and Australian regulatory status, read-only. Education only, not medical advice.

Hosted MCP server `https://peptidoo.com.au/mcp`, listed in the official MCP registry as `au.com.peptidoo/peptidoo`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Peptidoo profiles** (`tools.peptidoo_search_peptides.search`): Find public Peptidoo profiles by compound name, alias, registered product name, research area or recorded Australian status. Returns dated, cited summaries; it does not search the live web.
- **Read recent regulatory and research news** (`tools.peptidoo_latest_regulatory_news.get`): Return dated Peptidoo news summaries with limitations, related profiles and original sources. Event dates are not predictions, live regulatory checks or evidence of future approval.
- **Browse the Peptidoo atlas** (`tools.peptidoo_list_profiles.get`): Browse the public catalogue with exact research-area, recorded Australian status or scheduling, and evidence-label filters. Counts include all public records, including records too thin for search-engine indexing.
- **Read the Hype–Evidence Gap Index** (`tools.peptidoo_hype_evidence_gap_index.get`): Return a frozen monthly edition of Peptidoo's Hype–Evidence Gap Index: estimated Australian search attention set against each record's evidence label and Australian status. A high score describes a gap between attention and recorded evidence; it is not a finding about benefit, harm or approval, and a low score is not an endorsement.
- **Read open Australian trial registry listings** (`tools.peptidoo_trial_tracker_au.get`): Return Peptidoo's dated copy of open ClinicalTrials.gov and ANZCTR studies with an Australian site that name a catalogue compound. These are registry listings, not reviewed evidence or recruitment advice; dates are the sponsor's own estimates and never predict results or approval. A compound with no listing was not found in the snapshot, which does not mean no study exists.
