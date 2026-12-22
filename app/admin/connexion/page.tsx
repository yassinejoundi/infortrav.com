import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { LoginForm } from "./login-form";
import { getAdminSession } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Connexion",
  robots: { index: false, follow: false },
};

async function AdminLoginContent() {
  if (await getAdminSession()) redirect("/admin/devis");

  return (
    <section className="admin-login" aria-labelledby="admin-login-title">
      <p className="admin-kicker">Espace privé</p>
      <h1 id="admin-login-title">Connexion</h1>
      <p className="admin-intro">Connectez-vous pour consulter les demandes de devis et joindre les clients.</p>
      <LoginForm initialEmail={process.env.ADMIN_EMAIL ?? ""} />
    </section>
  );
}

export default function AdminLoginPage() {
  return <Suspense fallback={<p className="admin-loading" role="status">Chargement de la connexion…</p>}><AdminLoginContent /></Suspense>;
}
