"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

export type Row = {
  id: number;
  createdAt: string;
  email: string;
  profileId: string;
  painId: string;
  maturityId: string;
  profileLabel: string;
  painLabel: string;
  maturityLabel: string;
  magicWand: string | null;
  interested: boolean;
};

export function AdminDashboard({
  rows,
  dbError,
}: {
  rows: Row[];
  dbError: string | null;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [profileFilter, setProfileFilter] = useState<string>("all");
  const [onlyInterested, setOnlyInterested] = useState(false);

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (onlyInterested && !r.interested) return false;
      if (profileFilter !== "all" && r.profileId !== profileFilter) return false;
      if (!q) return true;
      return (
        r.email.toLowerCase().includes(q) ||
        r.profileLabel.toLowerCase().includes(q) ||
        r.painLabel.toLowerCase().includes(q) ||
        (r.magicWand ?? "").toLowerCase().includes(q)
      );
    });
  }, [rows, query, profileFilter, onlyInterested]);

  const stats = useMemo(() => computeStats(rows), [rows]);

  function exportCsv() {
    const header = [
      "id",
      "date",
      "email",
      "interesse_bootcamp",
      "profil",
      "defi",
      "maturite",
      "baguette_magique",
    ];
    const escape = (v: string) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = filtered.map((r) =>
      [
        r.id,
        new Date(r.createdAt).toISOString(),
        r.email,
        r.interested ? "oui" : "non",
        r.profileLabel,
        r.painLabel,
        r.maturityLabel,
        r.magicWand ?? "",
      ]
        .map((v) => escape(String(v)))
        .join(",")
    );
    const csv = [header.join(","), ...lines].join("\n");
    const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `diagnostics-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Tableau de bord</h1>
          <p className="text-sm text-slate-400">
            Diagnostics collectés et analyse des réponses
          </p>
        </div>
        <button
          onClick={logout}
          className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-800"
        >
          Déconnexion
        </button>
      </div>

      {dbError && (
        <div className="mb-6 rounded-xl bg-amber-500/10 px-4 py-3 text-sm text-amber-200 ring-1 ring-amber-500/30">
          {dbError}
        </div>
      )}

      {/* KPIs */}
      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <Kpi label="Diagnostics" value={stats.total} />
        <Kpi label="E-mails uniques" value={stats.uniqueEmails} />
        <Kpi label="🔥 Intéressés bootcamp" value={stats.interested} highlight />
        <Kpi label="Aujourd'hui" value={stats.today} />
        <Kpi label="7 derniers jours" value={stats.last7} />
      </div>

      {/* Distributions */}
      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        <Panel title="Répartition par profil">
          <BarList items={stats.byProfile} total={stats.total} />
        </Panel>
        <Panel title="Défis les plus cités">
          <BarList items={stats.byPain.slice(0, 8)} total={stats.total} />
        </Panel>
        <Panel title="Maturité IA">
          <BarList items={stats.byMaturity} total={stats.total} />
        </Panel>
        <Panel title="Volume (14 derniers jours)">
          <Sparkline data={stats.timeline} />
        </Panel>
      </div>

      {/* Table + filtres */}
      <Panel title={`Réponses (${filtered.length})`}>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher (email, profil, texte…)"
            className="min-w-[220px] flex-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-brand-500"
          />
          <select
            value={profileFilter}
            onChange={(e) => setProfileFilter(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-brand-500"
          >
            <option value="all">Tous les profils</option>
            {stats.byProfile.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          <label className="flex cursor-pointer select-none items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={onlyInterested}
              onChange={(e) => setOnlyInterested(e.target.checked)}
              className="accent-brand-500"
            />
            🔥 Intéressés seulement
          </label>
          <button
            onClick={exportCsv}
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-500"
          >
            Exporter CSV
          </button>
        </div>

        <div className="overflow-x-auto pretty-scroll">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr className="border-b border-slate-800">
                <th className="py-2 pr-3">Date</th>
                <th className="py-2 pr-3">E-mail</th>
                <th className="py-2 pr-3">Profil</th>
                <th className="py-2 pr-3">Défi</th>
                <th className="py-2 pr-3">Maturité</th>
                <th className="py-2 pr-3">Baguette magique</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-500">
                    Aucune réponse pour l'instant.
                  </td>
                </tr>
              )}
              {filtered.map((r) => (
                <tr
                  key={r.id}
                  className="border-b border-slate-800/60 align-top hover:bg-slate-800/30"
                >
                  <td className="whitespace-nowrap py-3 pr-3 text-slate-400">
                    {formatDate(r.createdAt)}
                  </td>
                  <td className="py-3 pr-3 font-medium text-slate-100">
                    <span className="flex items-center gap-2">
                      {r.email}
                      {r.interested && (
                        <span className="shrink-0 rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-300 ring-1 ring-amber-500/30">
                          🔥 Intéressé
                        </span>
                      )}
                    </span>
                  </td>
                  <td className="py-3 pr-3 text-slate-300">{r.profileLabel}</td>
                  <td className="py-3 pr-3 text-slate-300">{r.painLabel}</td>
                  <td className="py-3 pr-3 text-slate-400">
                    {r.maturityLabel}
                  </td>
                  <td className="max-w-xs py-3 pr-3 text-slate-400">
                    {r.magicWand ? (
                      <span className="italic">“{r.magicWand}”</span>
                    ) : (
                      <span className="text-slate-600">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </main>
  );
}

// ------------------------------------------------------------------ analytics

type Bucket = { id: string; label: string; count: number };

function computeStats(rows: Row[]) {
  const total = rows.length;
  const uniqueEmails = new Set(rows.map((r) => r.email.toLowerCase())).size;
  const interested = rows.filter((r) => r.interested).length;

  const now = new Date();
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  ).getTime();
  const sevenDaysAgo = now.getTime() - 7 * 864e5;

  let today = 0;
  let last7 = 0;
  for (const r of rows) {
    const t = new Date(r.createdAt).getTime();
    if (t >= startOfToday) today++;
    if (t >= sevenDaysAgo) last7++;
  }

  const byProfile = bucketize(rows, (r) => [r.profileId, r.profileLabel]);
  const byPain = bucketize(rows, (r) => [
    `${r.profileId}:${r.painId}`,
    r.painLabel,
  ]);
  const byMaturity = bucketize(rows, (r) => [r.maturityId, r.maturityLabel]);

  // Timeline sur 14 jours
  const timeline: { label: string; count: number }[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date(startOfToday - i * 864e5);
    const dayStart = d.getTime();
    const dayEnd = dayStart + 864e5;
    const count = rows.filter((r) => {
      const t = new Date(r.createdAt).getTime();
      return t >= dayStart && t < dayEnd;
    }).length;
    timeline.push({
      label: `${d.getDate()}/${d.getMonth() + 1}`,
      count,
    });
  }

  return {
    total,
    uniqueEmails,
    interested,
    today,
    last7,
    byProfile,
    byPain,
    byMaturity,
    timeline,
  };
}

function bucketize(
  rows: Row[],
  key: (r: Row) => [string, string]
): Bucket[] {
  const map = new Map<string, Bucket>();
  for (const r of rows) {
    const [id, label] = key(r);
    const existing = map.get(id);
    if (existing) existing.count++;
    else map.set(id, { id, label, count: 1 });
  }
  return [...map.values()].sort((a, b) => b.count - a.count);
}

// ------------------------------------------------------------------ UI bits

function Kpi({
  label,
  value,
  highlight,
}: {
  label: string;
  value: number;
  highlight?: boolean;
}) {
  return (
    <div
      className={[
        "rounded-2xl border p-5",
        highlight
          ? "border-amber-500/40 bg-amber-500/10"
          : "border-slate-800 bg-slate-900/50",
      ].join(" ")}
    >
      <div
        className={[
          "text-3xl font-bold",
          highlight ? "text-amber-300" : "text-white",
        ].join(" ")}
      >
        {value}
      </div>
      <div className="mt-1 text-xs uppercase tracking-wide text-slate-500">
        {label}
      </div>
    </div>
  );
}

function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-400">
        {title}
      </h3>
      {children}
    </div>
  );
}

function BarList({ items, total }: { items: Bucket[]; total: number }) {
  if (items.length === 0)
    return <p className="text-sm text-slate-500">Aucune donnée.</p>;
  const max = Math.max(...items.map((i) => i.count), 1);
  return (
    <div className="space-y-2.5">
      {items.map((it) => (
        <div key={it.id}>
          <div className="mb-1 flex items-center justify-between text-sm">
            <span className="truncate pr-3 text-slate-300">{it.label}</span>
            <span className="shrink-0 tabular-nums text-slate-400">
              {it.count}
              {total > 0 && (
                <span className="ml-1 text-xs text-slate-600">
                  ({Math.round((it.count / total) * 100)}%)
                </span>
              )}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-300"
              style={{ width: `${(it.count / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function Sparkline({ data }: { data: { label: string; count: number }[] }) {
  const max = Math.max(...data.map((d) => d.count), 1);
  return (
    <div className="flex h-40 items-end gap-1">
      {data.map((d, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-1">
          <div
            className="w-full rounded-t bg-gradient-to-t from-brand-600 to-brand-400"
            style={{ height: `${Math.max((d.count / max) * 100, 3)}%` }}
            title={`${d.label} : ${d.count}`}
          />
          <span className="text-[10px] text-slate-600">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}
