import type { ReactNode } from "react";
import { BrandLink } from "@/components/site/brand-link";
import "./admin.css";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="admin-layout">
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <header className="admin-header">
        <div className="shell admin-header-inner">
          <BrandLink />
          <p>Gestion des demandes</p>
        </div>
      </header>
      <main id="contenu" className="admin-main" tabIndex={-1}>{children}</main>
      <footer className="admin-footer shell">Accès réservé à l’équipe INFOR TRAV</footer>
    </div>
  );
}
