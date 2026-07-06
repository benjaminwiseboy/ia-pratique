import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { getAllSubmissions, type Submission } from "@/lib/db";
import {
  labelForProfile,
  labelForPain,
  labelForMaturity,
} from "@/lib/content";
import { AdminDashboard, type Row } from "./AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!isAuthenticated()) {
    redirect("/admin/login");
  }

  let rows: Row[] = [];
  let dbError: string | null = null;

  try {
    const submissions: Submission[] = await getAllSubmissions();
    rows = submissions.map((s) => ({
      id: s.id,
      createdAt: s.created_at,
      email: s.email,
      profileId: s.profile_id,
      painId: s.pain_id,
      maturityId: s.maturity,
      profileLabel: labelForProfile(s.profile_id),
      painLabel: labelForPain(s.profile_id, s.pain_id),
      maturityLabel: labelForMaturity(s.maturity),
      magicWand: s.magic_wand,
      interested: s.interested,
    }));
  } catch (err) {
    console.error("[admin] DB error:", err);
    dbError =
      "Impossible de charger les données. La base Postgres est-elle bien connectée à ce projet ?";
  }

  return <AdminDashboard rows={rows} dbError={dbError} />;
}
