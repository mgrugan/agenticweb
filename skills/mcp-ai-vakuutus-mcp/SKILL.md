# vakuutus.ai

Finnish business insurance by industry, a quick check, Riskiluotain policy review and booking.

Hosted MCP server `https://mcp.vakuutus.ai/mcp`, listed in the official MCP registry as `ai.vakuutus/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Pikatarkistuksen kysymykset / Quick check questions** (`tools.mcp_pikatarkistus_kysymykset.get`): Palauttaa pikatarkistuksen viisi kysymystä, vastausvaihtoehdot ja "miksi kysymme" -tekstit. Kysy ne käyttäjältä ja anna vastaukset työkalulle pikatarkistus_tulos. EN: Returns the five quick check questions with answer options and why each is asked. Ask them from the user and pass the answers to pikatarkistus_tulos.
- **Toimialatieto / Industry information** (`tools.mcp_toimialatieto.get`): Palauttaa toimialan lyhyen vastauksen, tyypilliset riskit, keskeiset vakuutukset ja yleisimmät virheet Matti Notkolan hyväksymästä sisällöstä sekä lähdelinkin sivulle. EN: Returns the short answer, typical risks, key insurance policies and common mistakes for an industry from content approved by Matti Notkola, with a source link.
- **Aloita Riskiluotain / Start a policy review** (`tools.mcp_aloita_riskiluotain.get`): Kertoo, miten yrityksen vakuutuskirja lähetetään Riskiluotaimeen osoitteessa https://vakuutus.ai/riskiluotain, ja palauttaa linkin. Työkalu ei ota vastaan tiedostoja eikä henkilötietoja: käyttäjä lähettää vakuutuskirjan itse sivulla. EN: Explains how to send a company insurance policy for review (Riskiluotain) at https://vakuutus.ai/riskiluotain and returns the link. The tool accepts no files or personal data: the user sends the policy on the page.
- **Varaa maksuton 30 minuutin tapaaminen / Book a free 30-minute meeting** (`tools.mcp_varaa_aika.get`): Palauttaa ajanvarauslinkin Matti Notkolalle ja Matin asiantuntijaprofiilin (koulutus, vakuutusmeklaritutkinto, työtapa). EN: Returns the booking link for a meeting with Matti Notkola, an independent insurance broker, and his expert profile (education, insurance broker examination, way of working).
