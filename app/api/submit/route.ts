import { NextRequest, NextResponse } from "next/server";
import { insertSubmission, hasDbConfig } from "@/lib/db";
import { getPain } from "@/lib/content";
import { MATURITY_OPTIONS } from "@/lib/content";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  let body: any;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Corps de requête invalide." }, { status: 400 });
  }

  const email = String(body?.email ?? "").trim().toLowerCase();
  const profileId = String(body?.profileId ?? "");
  const painId = String(body?.painId ?? "");
  const maturity = String(body?.maturity ?? "");
  const magicWand = body?.magicWand ? String(body.magicWand).slice(0, 2000) : null;

  // Validation
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Adresse e-mail invalide." }, { status: 400 });
  }
  if (!getPain(profileId, painId)) {
    return NextResponse.json(
      { error: "Combinaison profil / défi inconnue." },
      { status: 400 }
    );
  }
  if (!MATURITY_OPTIONS.some((m) => m.id === maturity)) {
    return NextResponse.json({ error: "Niveau de maturité invalide." }, { status: 400 });
  }

  // Mode preview local : sans base configurée et hors production, on accepte
  // l'envoi sans persister, pour pouvoir prévisualiser la page de résultats.
  if (!hasDbConfig() && process.env.NODE_ENV !== "production") {
    console.warn(
      "[submit] Aucune base configurée — mode preview (réponse non enregistrée)."
    );
    return NextResponse.json({ ok: true, id: 0, preview: true });
  }

  try {
    const id = await insertSubmission({
      email,
      profileId,
      painId,
      maturity,
      magicWand,
      userAgent: req.headers.get("user-agent"),
      referrer: req.headers.get("referer"),
    });
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error("[submit] DB error:", err);
    return NextResponse.json(
      {
        error:
          "Impossible d'enregistrer votre réponse pour le moment. Vérifiez la configuration de la base de données.",
      },
      { status: 500 }
    );
  }
}
