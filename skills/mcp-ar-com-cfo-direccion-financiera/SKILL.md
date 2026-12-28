# CFO · dirección financiera

Dirección financiera: flujo de fondos, presupuesto, tablero y financiamiento. Solo lectura.

Hosted MCP server `https://cfo.com.ar/mcp`, listed in the official MCP registry as `ar.com.cfo/direccion-financiera`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Informes de dirección financiera del sitio** (`tools.direccion_financiera_temas_direccion_financiera.get`): Índice de los informes de cfo.com.ar: identificador, nombre, pregunta que responde cada uno, decisión que habilita y dirección. El texto entero se pide con tema_direccion_financiera.
- **Leer un informe de dirección financiera** (`tools.direccion_financiera_tema_direccion_financiera.get`): Un informe de cfo.com.ar completo: pregunta que responde, decisión que habilita, síntesis, secciones con qué mirar, con qué frecuencia y quién decide (cada una marcada como norma o criterio profesional), señales de alerta, preguntas y fuentes oficiales con su enlace. Tasas, cupos, montos y plazos no figuran: hay que leerlos en esas fuentes.
