import { NextRequest, NextResponse } from "next/server";
import { markInterested, hasDbConfig } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  let id = 0;
  try {
    const body = await req.json();
    id = Number(body?.id);
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  // Mode preview local : sans base configurée et hors production, on confirme
  // sans persister, pour pouvoir tester le parcours de bout en bout.
  if (!hasDbConfig() && process.env.NODE_ENV !== "production") {
    return NextResponse.json({ ok: true, preview: true });
  }

  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: "Identifiant invalide." }, { status: 400 });
  }

  try {
    const found = await markInterested(id);
    if (!found) {
      return NextResponse.json({ error: "Réponse introuvable." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[interest] DB error:", err);
    return NextResponse.json(
      { error: "Impossible d'enregistrer votre intérêt pour le moment." },
      { status: 500 }
    );
  }
}
