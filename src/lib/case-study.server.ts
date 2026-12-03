import { streamResponse, GatewayError } from "@lovable.dev/ai-gateway";

export type CaseInput = {
  brand: string;
  lang: "es" | "en";
  notes: string;
  metrics: { label: string; value: string }[];
};

const SYSTEM = `Eres redactor de casos de éxito de marketing digital para el CV de Julio César Gómez.
Reglas estrictas:
- Usa SOLO las cifras y hechos que aparecen en las métricas verificadas y las notas. Nunca inventes, estimes, redondees ni deduzcas números.
- Si falta un dato clave (presupuesto, CTR, CPC/CPL, conversiones, ROAS, periodo, plataforma, objetivo), escribe [DATO FALTANTE: ...] en su lugar.
- Termina con una sección "Datos faltantes" que liste lo que haría falta para completar la ficha.
- Formato Markdown: Título, Contexto, Reto, Estrategia, Resultados (solo verificados), Datos faltantes.
- Tono profesional y orientado a convertir, breve.`;

export async function draftCaseStudy(input: CaseInput) {
  const metrics = input.metrics.length
    ? input.metrics.map((m) => `- ${m.label}: ${m.value}`).join("\n")
    : "(ninguna)";
  const user = `Idioma de salida: ${input.lang === "es" ? "español" : "inglés"}
Marca: ${input.brand}
Métricas verificadas:
${metrics}
Notas:
${input.notes || "(sin notas)"}`;
  try {
    const stream = await streamResponse({
      model: "openai/gpt-6-astra",
      instructions: SYSTEM,
      input: user,
    });
    let text = "";
    for await (const ev of stream) {
      if (ev.type === "response.output_text.delta") text += ev.delta;
    }
    return { text, error: null as string | null };
  } catch (e) {
    if (e instanceof GatewayError) {
      console.error("AI gateway error", e.code, e.httpStatus, e.message);
      if (e.httpStatus === 402) return { text: "", error: "Sin créditos de IA disponibles." };
      if (e.httpStatus === 429) return { text: "", error: "Demasiadas solicitudes, intenta en un momento." };
    } else console.error(e);
    return { text: "", error: "No se pudo generar la ficha. Intenta de nuevo." };
  }
}
