import { DiagnosticForm } from "./components/DiagnosticForm";

export default function Home() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-10 sm:py-16">
      <header className="mx-auto mb-12 max-w-2xl text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-200">
          🎯 Diagnostic gratuit · 2 minutes
        </div>
        <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-5xl">
          Votre diagnostic{" "}
          <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
            IA personnalisé
          </span>
        </h1>
      </header>

      <section className="rounded-3xl border border-slate-800 bg-slate-900/40 p-5 shadow-2xl backdrop-blur sm:p-10">
        <DiagnosticForm />
      </section>

      <footer className="mx-auto mt-10 max-w-2xl text-center text-xs text-slate-600">
        Vos données restent confidentielles et servent uniquement à personnaliser
        votre diagnostic.
      </footer>
    </main>
  );
}
