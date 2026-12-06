# Lemma LGS Puan

Approximate Turkish LGS exam score, nets-to-points table, target nets and MEBİ mock-exam calendar.

Hosted MCP server `https://lemmaakademi.com/mcp`, listed in the official MCP registry as `com.lemmaakademi/lgs-puan`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Kaç net kaç puan tablosu** (`tools.lgs_puan_lgs_net_puan_tablosu.get`): Returns the approximate Turkish LGS "how many nets for how many points" table: for total nets from 0 to 90 the lowest and highest possible score (depending on which subjects the nets come from), plus the point value of one net and the loss from one wrong answer in each subject. Use it for questions like "LGS 70 net kaç puan" or "which subject's net is worth more". Optional step sets the net interval (default 5).
- **Hedef puan için gereken net** (`tools.lgs_puan_lgs_hedef_net.get`): Given a target Turkish LGS score (100–500), returns the approximate total nets needed: the minimum if nets come from the highest-weighted subjects (Turkish, Math, Science) and the maximum if they come from the lowest-weighted ones. Use it when a student asks how many nets a target score or school requires.
- **MEBİ deneme takvimi** (`tools.lgs_puan_mebi_deneme_takvimi.get`): Returns the 2026–2027 MEB (Turkish Ministry of Education) MEBİ LGS mock-exam calendar: ten exam windows from November 2026 to June 2027, each with start and end date, and which one is current or next on a given date. Source: MEB announcement of 17.09.2026 and its calendar PDF.
