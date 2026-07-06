"use client";

import { useState } from "react";
import { type ResultTemplate } from "@/lib/content";
import { renderInline } from "./RichText";

export function ResultView({
  result,
  email,
  submissionId,
  painLabel,
}: {
  result: ResultTemplate;
  email: string;
  submissionId: number;
  painLabel: string;
}) {
  const [copied, setCopied] = useState(false);
  const [interest, setInterest] = useState<
    "idle" | "loading" | "done" | "error"
  >("idle");

  async function registerInterest() {
    setInterest("loading");
    try {
      const res = await fetch("/api/interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: submissionId }),
      });
      if (!res.ok) throw new Error();
      setInterest("done");
    } catch {
      setInterest("error");
    }
  }

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(result.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard indisponible */
    }
  }

  return (
    <div className="animate-fade-in-up">
      <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-300">
        Votre diagnostic personnalisé
      </p>

      <article className="prose-diag">
        <p className="!text-lg !text-slate-200">
          D'après vos réponses, voici concrètement comment l'IA peut vous
          aider sur votre principale difficulté
          {painLabel ? " : " : "."}
          {painLabel && <strong>{painLabel}.</strong>}
        </p>
        <h1>{result.diagnosticTitle}</h1>
        {result.diagnostic.map((p, i) => (
          <p key={i}>{renderInline(p)}</p>
        ))}

        {/* Quick win */}
        <div className="my-8 rounded-2xl border border-brand-500/30 bg-brand-500/5 p-5 sm:p-6">
          <h3 className="!mt-0">{result.quickWinTitle}</h3>
          <p>{renderInline(result.quickWinIntro)}</p>

          <div className="relative mt-4">
            <div className="flex items-center justify-between rounded-t-xl bg-slate-800/80 px-4 py-2 text-xs text-slate-400">
              <span>Prompt prêt à l'emploi</span>
              <button
                onClick={copyPrompt}
                className="rounded-md bg-brand-600 px-3 py-1 text-xs font-semibold text-white transition hover:bg-brand-500"
              >
                {copied ? "Copié ✓" : "Copier"}
              </button>
            </div>
            <pre className="pretty-scroll max-h-96 overflow-auto rounded-b-xl bg-slate-900/90 p-4 text-sm leading-relaxed text-slate-200 ring-1 ring-slate-700/50">
              <code className="whitespace-pre-wrap break-words font-mono">
                {result.prompt}
              </code>
            </pre>
          </div>
        </div>

        {/* Idée d'automatisation */}
        <div className="my-8 rounded-2xl border border-cyan-500/30 bg-cyan-500/5 p-5 sm:p-6">
          <h3 className="!mt-0">
            ⚙️ Le cran au-dessus : une idée d'automatisation
          </h3>
          <p className="!mb-0">{renderInline(result.automationIdea)}</p>
        </div>

        {/* Outils */}
        <h3>🛠️ Les outils d'IA utiles pour ce cas d'usage</h3>
        <ul>
          {result.tools.map((t, i) => (
            <li key={i}>
              <strong>{t.name} :</strong> {t.desc}
            </li>
          ))}
        </ul>

        {/* Autres leviers */}
        <h3>💡 Et ce n'est que le début : {result.otherLevers.length} autres
          leviers pour vous</h3>
        <p>
          Le prompt ci-dessus règle <strong>une</strong> tâche. Mais l'IA peut
          en automatiser bien d'autres dans votre métier. Voici{" "}
          {result.otherLevers.length} autres cas d'usage concrets — autant de
          solutions que l'on peut réellement mettre en place et intégrer à vos
          outils :
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {result.otherLevers.map((l, i) => (
            <div
              key={i}
              className="flex gap-3 rounded-xl border border-slate-700/60 bg-slate-800/40 p-4"
            >
              <span className="mt-0.5 text-brand-300">▹</span>
              <div>
                <p className="!mb-1 font-semibold text-white">{l.title}</p>
                <p className="!mb-0 text-sm text-slate-400">{l.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bootcamp CTA */}
        <div className="mt-10 rounded-2xl bg-gradient-to-br from-brand-700 to-brand-900 p-6 sm:p-8 ring-1 ring-brand-500/40">
          <h3 className="!mt-0 !text-white">{result.bootcampTitle}</h3>
          {result.bootcamp.map((p, i) => (
            <p key={i} className="text-brand-100">
              {renderInline(p)}
            </p>
          ))}

          {interest === "done" ? (
            <div className="mt-4 rounded-xl bg-white/10 p-4 ring-1 ring-white/20">
              <p className="!mb-1 font-semibold text-white">
                ✅ C'est noté, merci !
              </p>
              <p className="!mb-0 text-sm text-brand-100">
                Vous faites partie des premiers informés. On vous écrit à{" "}
                <strong className="text-white">{email}</strong> dès l'ouverture
                des inscriptions au Bootcamp.
              </p>
            </div>
          ) : (
            <div className="mt-5 text-center">
              <button
                onClick={registerInterest}
                disabled={interest === "loading"}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-brand-800 shadow-lg transition hover:bg-brand-50 disabled:opacity-70"
              >
                {interest === "loading"
                  ? "Un instant…"
                  : "🚀 Ça m'intéresse — préviens-moi au lancement"}
              </button>
              <p className="mt-3 text-sm text-brand-200/80">
                Aucun engagement : on vous recontacte simplement à{" "}
                <strong className="text-white">{email}</strong> quand le
                programme ouvrira. Vous pourrez alors décider.
              </p>
              {interest === "error" && (
                <p className="mt-2 text-sm text-red-200">
                  Oups, ça n'a pas fonctionné. Réessayez dans un instant.
                </p>
              )}
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
