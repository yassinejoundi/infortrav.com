import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin-auth";

async function AdminIndexRedirect() {
  return redirect(await getAdminSession() ? "/admin/devis" : "/admin/connexion");
}

export default function AdminIndexPage() {
  return <Suspense fallback={<p className="admin-loading" role="status">Ouverture de l’espace privé…</p>}><AdminIndexRedirect /></Suspense>;
}
