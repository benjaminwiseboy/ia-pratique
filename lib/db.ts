import { neon } from "@neondatabase/serverless";

/**
 * Connexion Postgres (Neon).
 * Sur Vercel, quand vous ajoutez une base "Postgres" (Neon) au projet,
 * la variable DATABASE_URL est injectée automatiquement.
 * On accepte aussi POSTGRES_URL pour compatibilité avec l'ancien Vercel Postgres.
 */
export function hasDbConfig(): boolean {
  return Boolean(
    process.env.DATABASE_URL ||
      process.env.POSTGRES_URL ||
      process.env.POSTGRES_PRISMA_URL
  );
}

function getSql() {
  const url =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL;
  if (!url) {
    throw new Error(
      "Aucune URL de base de données. Définissez DATABASE_URL (ou POSTGRES_URL)."
    );
  }
  return neon(url);
}

export type Submission = {
  id: number;
  created_at: string;
  email: string;
  profile_id: string;
  pain_id: string;
  maturity: string;
  magic_wand: string | null;
  user_agent: string | null;
  referrer: string | null;
  interested: boolean;
  interested_at: string | null;
};

let tableReady: Promise<void> | null = null;

/** Crée la table si elle n'existe pas (idempotent, exécuté une seule fois par instance). */
export function ensureTable(): Promise<void> {
  if (!tableReady) {
    tableReady = (async () => {
      const sql = getSql();
      await sql`
        CREATE TABLE IF NOT EXISTS submissions (
          id SERIAL PRIMARY KEY,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          email TEXT NOT NULL,
          profile_id TEXT NOT NULL,
          pain_id TEXT NOT NULL,
          maturity TEXT NOT NULL,
          magic_wand TEXT,
          user_agent TEXT,
          referrer TEXT
        );
      `;
      await sql`CREATE INDEX IF NOT EXISTS idx_submissions_created_at ON submissions (created_at DESC);`;
      // Colonnes ajoutées après coup (compatibles avec une table déjà créée).
      await sql`ALTER TABLE submissions ADD COLUMN IF NOT EXISTS interested BOOLEAN NOT NULL DEFAULT FALSE;`;
      await sql`ALTER TABLE submissions ADD COLUMN IF NOT EXISTS interested_at TIMESTAMPTZ;`;
    })().catch((err) => {
      // Réinitialise pour permettre une nouvelle tentative au prochain appel.
      tableReady = null;
      throw err;
    });
  }
  return tableReady;
}

export type NewSubmission = {
  email: string;
  profileId: string;
  painId: string;
  maturity: string;
  magicWand?: string | null;
  userAgent?: string | null;
  referrer?: string | null;
};

export async function insertSubmission(data: NewSubmission): Promise<number> {
  await ensureTable();
  const sql = getSql();
  const rows = (await sql`
    INSERT INTO submissions (email, profile_id, pain_id, maturity, magic_wand, user_agent, referrer)
    VALUES (
      ${data.email},
      ${data.profileId},
      ${data.painId},
      ${data.maturity},
      ${data.magicWand ?? null},
      ${data.userAgent ?? null},
      ${data.referrer ?? null}
    )
    RETURNING id;
  `) as { id: number }[];
  return rows[0].id;
}

export async function getAllSubmissions(): Promise<Submission[]> {
  await ensureTable();
  const sql = getSql();
  const rows = (await sql`
    SELECT id, created_at, email, profile_id, pain_id, maturity, magic_wand,
           user_agent, referrer, interested, interested_at
    FROM submissions
    ORDER BY created_at DESC;
  `) as Submission[];
  return rows;
}

/** Marque un lead comme intéressé par le bootcamp. Renvoie false si l'id est introuvable. */
export async function markInterested(id: number): Promise<boolean> {
  await ensureTable();
  const sql = getSql();
  const rows = (await sql`
    UPDATE submissions
    SET interested = TRUE, interested_at = NOW()
    WHERE id = ${id}
    RETURNING id;
  `) as { id: number }[];
  return rows.length > 0;
}
