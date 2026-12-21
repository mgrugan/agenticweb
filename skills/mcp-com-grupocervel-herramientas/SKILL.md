# Grupo CerVel

Mexico's INPC (INEGI), inflation between months, the Art. 17-A tax update factor and e.firma expiry.

Hosted MCP server `https://grupocervel.com/mcp`, listed in the official MCP registry as `com.grupocervel/herramientas`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Consultar el INPC de un mes** (`tools.herramientas_consultar_inpc.get`): Devuelve el valor del INPC publicado por el INEGI (base 2a quincena de julio de 2018 = 100) de un mes. Sin mes, devuelve el último publicado. Sirve para preguntas como «¿cuál es el INPC de agosto de 2026?» o «¿cuál es el último INPC?».
- **Tarifa del ISR por venta de inmuebles (Art. 126 LISR)** (`tools.herramientas_consultar_tarifa_isr_inmuebl.get`): Devuelve la tarifa del Art. 126 de la Ley del ISR que publica el SAT en el Anexo 8 de la Resolución Miscelánea Fiscal para el pago provisional por la venta de inmuebles de personas físicas: límite inferior y superior, cuota fija y porcentaje sobre el excedente. Se aplica a la ganancia ya dividida entre los años de tenencia.
