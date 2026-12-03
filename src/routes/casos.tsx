import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { Plus, Trash2, Sparkles, Copy } from "lucide-react";
import { generateCaseStudy } from "@/lib/case-study.functions";
import { projectCards } from "@/data/projects";

export const Route = createFileRoute("/casos")({
  head: () => ({
    meta: [
      { title: "Generador de casos de éxito | Julio César Gómez" },
      { name: "description", content: "Herramienta privada para redactar fichas de casos de éxito con métricas verificadas." },
      { property: "og:title", content: "Generador de casos de éxito" },
      { property: "og:description", content: "Fichas de casos de éxito con métricas verificadas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CasosPage,
});

type Metric = { label: string; value: string };

function CasosPage() {
  const [brand, setBrand] = useState(projectCards[0]?.brand ?? "");
  const [lang, setLang] = useState<"es" | "en">("es");
  const [notes, setNotes] = useState("");
  const [metrics, setMetrics] = useState<Metric[]>([
    { label: "Presupuesto", value: "" },
    { label: "CTR", value: "" },
  ]);
  const gen = useServerFn(generateCaseStudy);
  const m = useMutation({ mutationFn: gen });
  const clean = metrics.filter((x) => x.label.trim() && x.value.trim());
  const field = "w-full rounded-xl bg-surface/60 border border-border px-4 py-2.5 text-sm outline-hidden focus:ring-2 focus:ring-ring";

  return (
    <main className="min-h-screen bg-gradient-hero px-4 md:px-8 py-16">
      <div className="max-w-5xl mx-auto">
        <Link to="/" className="text-sm text-primary">← Volver al CV</Link>
        <h1 className="font-display text-3xl md:text-4xl font-extrabold text-gradient-light mt-4">Generador de casos de éxito</h1>
        <p className="text-muted-foreground mt-2 mb-10">Escribe solo datos verificados. La IA no inventa cifras y marca lo que falta.</p>
        <div className="grid gap-6 lg:grid-cols-2">
          <form
            className="glass rounded-2xl p-6 space-y-4"
            onSubmit={(e) => { e.preventDefault(); m.mutate({ data: { brand, lang, notes, metrics: clean } }); }}
          >
            <label className="block text-sm">Marca
              <input className={field + " mt-1"} list="brands" value={brand} onChange={(e) => setBrand(e.target.value)} required />
              <datalist id="brands">{projectCards.map((p) => <option key={p.brand} value={p.brand} />)}</datalist>
            </label>
            <label className="block text-sm">Idioma
              <select className={field + " mt-1"} value={lang} onChange={(e) => setLang(e.target.value as "es" | "en")}>
                <option value="es">Español</option><option value="en">English</option>
              </select>
            </label>
            <div>
              <p className="text-sm mb-2">Métricas verificadas</p>
              <div className="space-y-2">
                {metrics.map((x, i) => (
                  <div key={i} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-2">
                    <input aria-label="Métrica" className={field} placeholder="Métrica" value={x.label} onChange={(e) => setMetrics(metrics.map((y, j) => j === i ? { ...y, label: e.target.value } : y))} />
                    <input aria-label="Valor" className={field} placeholder="Valor" value={x.value} onChange={(e) => setMetrics(metrics.map((y, j) => j === i ? { ...y, value: e.target.value } : y))} />
                    <button type="button" aria-label="Quitar métrica" className="text-muted-foreground hover:text-destructive" onClick={() => setMetrics(metrics.filter((_, j) => j !== i))}><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
              <button type="button" className="mt-2 text-sm text-primary inline-flex items-center gap-1" onClick={() => setMetrics([...metrics, { label: "", value: "" }])}><Plus className="w-4 h-4" /> Añadir métrica</button>
            </div>
            <label className="block text-sm">Notas del proyecto
              <textarea className={field + " mt-1 min-h-40"} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Objetivo, estrategia, plataformas, aprendizajes..." />
            </label>
            <button disabled={m.isPending} className="w-full rounded-full bg-primary text-primary-foreground py-3 font-semibold shadow-glow inline-flex justify-center items-center gap-2 disabled:opacity-60">
              <Sparkles className="w-4 h-4" /> {m.isPending ? "Redactando..." : "Redactar ficha"}
            </button>
          </form>
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-lg">Ficha</h2>
              {m.data?.text && <button className="text-sm text-primary inline-flex items-center gap-1" onClick={() => navigator.clipboard.writeText(m.data.text)}><Copy className="w-4 h-4" /> Copiar</button>}
            </div>
            {m.data?.error && <p className="text-destructive text-sm">{m.data.error}</p>}
            {m.isError && <p className="text-destructive text-sm">No se pudo generar la ficha.</p>}
            {m.data?.text
              ? <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">{m.data.text}</pre>
              : !m.isPending && <p className="text-muted-foreground text-sm">Aquí aparecerá tu ficha de caso de éxito.</p>}
          </div>
        </div>
      </div>
    </main>
  );
}
