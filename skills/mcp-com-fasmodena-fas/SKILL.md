# FAS · Functional Athletic System

Servizi, prezzi, sedi e orari liberi di FAS: bikefitting, performance test e coaching online.

Hosted MCP server `https://fasmodena.com/mcp`, listed in the official MCP registry as `com.fasmodena/fas`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Servizi e prezzi** (`tools.fas_servizi.get`): Elenco dei servizi di FAS con prezzo, durata, sedi e link per prenotare. Filtri facoltativi: area, sede, testo. / List of FAS services (bikefitting, lab performance tests, online coaching) with price, duration, locations and booking link.
- **Dettaglio di un servizio** (`tools.fas_dettaglio_servizio.get`): Tutto su un servizio: sedute e prezzi (Setup, Review, Check…), durata, sedi, cosa portare, garanzia, link alla pagina e alla prenotazione. / Full details of one service by id.
- **Piani di coaching online** (`tools.fas_piani_coaching.get`): I piani di coaching online Base, Light e Prime: cosa includono, per chi sono, prezzi per 3, 6 e 12 mesi e tabella di confronto. / Online coaching plans with prices and comparison.
- **Sedi e contatti** (`tools.fas_sedi_e_contatti.get`): Le tre sedi (Modena, Bologna, Cesena) con indirizzo, mappa e giorni in sede, più telefono, WhatsApp, email e social. / Locations, opening slots and contacts.
- **Come lavora FAS** (`tools.fas_come_funziona.get`): Regole e modo di lavorare: prenotazione e pagamento, rimborsi, spostare un appuntamento, coaching, questionari, codice personale, garanzia. / How FAS works: booking, payment, refunds, rescheduling, policies.
- **Servizi partner** (`tools.fas_partner.get`): Professionisti convenzionati con FAS: nutrizione, fisioterapia, medicina. / Partner professionals (nutrition, physiotherapy, medicine).
