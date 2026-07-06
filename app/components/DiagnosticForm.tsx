"use client";

import { useMemo, useState } from "react";
import {
  PROFILES,
  MATURITY_OPTIONS,
  MAGIC_WAND_QUESTION,
  EMAIL_QUESTION,
  getProfile,
  getPain,
  getResult,
} from "@/lib/content";
import { ResultView } from "./ResultView";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Step =
  | "intro"
  | "profile"
  | "pain"
  | "maturity"
  | "wand"
  | "email"
  | "result";

const STEP_ORDER: Step[] = ["profile", "pain", "maturity", "wand", "email"];

export function DiagnosticForm() {
  const [step, setStep] = useState<Step>("intro");
  const [profileId, setProfileId] = useState<string | null>(null);
  const [painId, setPainId] = useState<string | null>(null);
  const [maturity, setMaturity] = useState<string | null>(null);
  const [magicWand, setMagicWand] = useState("");
  const [email, setEmail] = useState("");
  const [submissionId, setSubmissionId] = useState<number>(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const profile = profileId ? getProfile(profileId) : null;
  const stepIndex = STEP_ORDER.indexOf(step as Step);
  const progress =
    step === "result" ? 100 : Math.round((stepIndex / STEP_ORDER.length) * 100);

  const result = useMemo(() => {
    if (profileId && painId) return getResult(profileId, painId) ?? null;
    return null;
  }, [profileId, painId]);

  function goBack() {
    setError(null);
    const idx = STEP_ORDER.indexOf(step as Step);
    if (idx > 0) setStep(STEP_ORDER[idx - 1]);
  }

  function pickProfile(id: string) {
    setProfileId(id);
    setPainId(null); // reset douleur si on change de profil
    setStep("pain");
  }

  function pickPain(id: string) {
    setPainId(id);
    setStep("maturity");
  }

  function pickMaturity(id: string) {
    setMaturity(id);
    setStep("wand");
  }

  async function submit() {
    setError(null);
    if (!EMAIL_RE.test(email.trim())) {
      setError("Merci d'entrer une adresse e-mail valide.");
      return;
    }
    if (!profileId || !painId || !maturity) {
      setError("Il manque des réponses. Reprenez le diagnostic depuis le début.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          profileId,
          painId,
          maturity,
          magicWand: magicWand.trim() || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Une erreur est survenue.");
      }
      setSubmissionId(typeof data?.id === "number" ? data.id : 0);
      setStep("result");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e: any) {
      setError(e?.message || "Impossible d'envoyer le diagnostic.");
    } finally {
      setSubmitting(false);
    }
  }

  // -------------------------------------------------------------- Résultat
  if (step === "result" && result) {
    return (
      <div className="mx-auto max-w-3xl">
        <ResultView
          result={result}
          email={email.trim()}
          submissionId={submissionId}
          painLabel={
            profileId && painId
              ? getPain(profileId, painId)?.label ?? ""
              : ""
          }
        />
      </div>
    );
  }

  // -------------------------------------------------------------- Intro
  if (step === "intro") {
    return (
      <div className="mx-auto max-w-2xl animate-fade-in-up text-center">
        <h2 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
          Connaître l'IA, c'est bien.{" "}
          <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
            L'appliquer à VOTRE quotidien, c'est ce qui change tout.
          </span>
        </h2>
        <div className="mx-auto mt-6 max-w-xl space-y-4 text-left text-slate-300">
          <p>
            On entend partout que l'IA est puissante. Mais concrètement ?
            Vous savez que des outils comme ChatGPT ou Claude peuvent vous
            aider… sans jamais voir <strong className="text-white">comment
            ça s'applique à vous</strong>, à votre métier, à vos tâches de
            tous les jours.
          </p>
          <p>
            C'est exactement ce que ce diagnostic révèle. En moins de
            2 minutes, il identifie des{" "}
            <strong className="text-white">cas d'usage concrets</strong>,
            taillés pour votre profil et vos vrais défis — et vous repartez
            avec un <strong className="text-white">prompt expert prêt à
            l'emploi</strong> que vous pouvez utiliser dès aujourd'hui.
          </p>
        </div>
        <button
          onClick={() => setStep("profile")}
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-brand-900/40 transition hover:bg-brand-500"
        >
          Commencer le diagnostic →
        </button>
        <p className="mt-4 text-xs text-slate-500">
          Gratuit · 5 questions · résultat immédiat
        </p>
      </div>
    );
  }

  // -------------------------------------------------------------- Formulaire
  return (
    <div className="mx-auto max-w-2xl">
      {/* Barre de progression */}
      <div className="mb-8">
        <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
          <span>
            Étape {stepIndex + 1} / {STEP_ORDER.length}
          </span>
          <span>~ 2 minutes</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-300 transition-all duration-500"
            style={{ width: `${Math.max(progress, 6)}%` }}
          />
        </div>
      </div>

      <div key={step} className="animate-fade-in-up">
        {/* Q1 — Profil */}
        {step === "profile" && (
          <Question title="Quel est votre profil ou votre domaine d'activité principal ?">
            <div className="grid gap-3 sm:grid-cols-2">
              {PROFILES.map((p) => (
                <Choice
                  key={p.id}
                  selected={profileId === p.id}
                  onClick={() => pickProfile(p.id)}
                >
                  <span className="text-xl">{p.emoji}</span>
                  <span>{p.label}</span>
                </Choice>
              ))}
            </div>
          </Question>
        )}

        {/* Q2.x — Douleur (conditionnel) */}
        {step === "pain" && profile && (
          <Question title={profile.question}>
            <div className="grid gap-3">
              {profile.pains.map((p) => (
                <Choice
                  key={p.id}
                  selected={painId === p.id}
                  onClick={() => pickPain(p.id)}
                  align="start"
                >
                  <span className="flex flex-col">
                    <span className="font-semibold">{p.label}</span>
                    <span className="mt-0.5 text-sm text-slate-400">
                      {p.description}
                    </span>
                  </span>
                </Choice>
              ))}
            </div>
          </Question>
        )}

        {/* Q3 — Maturité */}
        {step === "maturity" && (
          <Question title="Où en êtes-vous aujourd'hui avec l'Intelligence Artificielle (comme ChatGPT ou Claude) ?">
            <div className="grid gap-3">
              {MATURITY_OPTIONS.map((m) => (
                <Choice
                  key={m.id}
                  selected={maturity === m.id}
                  onClick={() => pickMaturity(m.id)}
                >
                  <span>{m.label}</span>
                </Choice>
              ))}
            </div>
          </Question>
        )}

        {/* Q4 — Baguette magique */}
        {step === "wand" && (
          <Question title={MAGIC_WAND_QUESTION}>
            <p className="-mt-2 mb-4 text-sm text-slate-400">
              Optionnel, mais c'est souvent la réponse qui rend votre
              diagnostic le plus pertinent.
            </p>
            <textarea
              value={magicWand}
              onChange={(e) => setMagicWand(e.target.value)}
              rows={4}
              maxLength={2000}
              placeholder="Ex : « Que mes comptes-rendus de réunion s'écrivent tout seuls »…"
              className="w-full rounded-xl border border-slate-700 bg-slate-900/60 p-4 text-slate-100 outline-none ring-brand-500/40 transition focus:border-brand-500 focus:ring-2"
            />
            <div className="mt-5 flex justify-end">
              <PrimaryButton onClick={() => setStep("email")}>
                Continuer
              </PrimaryButton>
            </div>
          </Question>
        )}

        {/* Q5 — Email */}
        {step === "email" && (
          <Question title={EMAIL_QUESTION}>
            <p className="-mt-2 mb-4 text-sm text-slate-400">
              Une adresse valide est nécessaire pour débloquer votre
              diagnostic, qui s'affiche aussitôt à l'écran. Aucun spam.
            </p>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") submit();
              }}
              placeholder="vous@exemple.com"
              autoFocus
              className="w-full rounded-xl border border-slate-700 bg-slate-900/60 p-4 text-lg text-slate-100 outline-none ring-brand-500/40 transition focus:border-brand-500 focus:ring-2"
            />
            <div className="mt-5 flex justify-end">
              <PrimaryButton onClick={submit} disabled={submitting}>
                {submitting ? "Génération…" : "Voir mon diagnostic →"}
              </PrimaryButton>
            </div>
          </Question>
        )}

        {error && (
          <p className="mt-4 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-300 ring-1 ring-red-500/30">
            {error}
          </p>
        )}

        {/* Navigation retour */}
        {stepIndex > 0 && step !== "result" && (
          <button
            onClick={goBack}
            className="mt-6 text-sm text-slate-500 transition hover:text-slate-300"
          >
            ← Retour
          </button>
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ sous-composants

function Question({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="mb-5 text-xl font-bold text-white sm:text-2xl">{title}</h2>
      {children}
    </div>
  );
}

function Choice({
  children,
  selected,
  onClick,
  align = "center",
}: {
  children: React.ReactNode;
  selected?: boolean;
  onClick: () => void;
  align?: "center" | "start";
}) {
  return (
    <button
      onClick={onClick}
      className={[
        "flex w-full gap-3 rounded-xl border p-4 text-left transition",
        align === "center" ? "items-center" : "items-start",
        selected
          ? "border-brand-400 bg-brand-500/15 ring-1 ring-brand-400"
          : "border-slate-700 bg-slate-800/40 hover:border-brand-500/60 hover:bg-slate-800/70",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function PrimaryButton({
  children,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="rounded-xl bg-brand-600 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-900/40 transition hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {children}
    </button>
  );
}
