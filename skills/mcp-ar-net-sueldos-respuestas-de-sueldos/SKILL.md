# Sueldos · aguinaldo, vacaciones y licencias

Aguinaldo, vacaciones, licencias, enfermedad y maternidad en Argentina, con cálculo. Solo lectura.

Hosted MCP server `https://sueldos.net.ar/mcp`, listed in the official MCP registry as `ar.net.sueldos/respuestas-de-sueldos`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Temas de sueldos del sitio** (`tools.respuestas_de_sueldo_temas_de_sueldos.get`): Lista de los temas que explica sueldos.net.ar: identificador, nombre, la respuesta en una frase y la dirección de la página. El texto completo de un tema se pide con tema_de_sueldos.
- **Leer un tema de sueldos** (`tools.respuestas_de_sueldo_tema_de_sueldos.get`): Un tema de sueldos.net.ar completo: la respuesta en una frase, lo esencial, cómo se calcula (en palabras), las secciones, las preguntas frecuentes y las normas oficiales con su enlace. No trae importes ni escalas.
- **Días de vacaciones según la antigüedad** (`tools.respuestas_de_sueldo_dias_de_vacaciones.get`): Días corridos de vacaciones que fija el artículo 150 de la Ley de Contrato de Trabajo para una antigüedad dada, con la cita del inciso aplicado. La antigüedad es la que se tiene al 31 de diciembre del año al que corresponden las vacaciones. No contempla lo que agregue el convenio colectivo.
