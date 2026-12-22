"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function AdminLogout() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  return (
    <button className="admin-logout" type="button" disabled={pending} onClick={async () => {
      setPending(true);
      try {
        await fetch("/api/admin/session", { method: "DELETE" });
      } finally {
        router.replace("/admin/connexion");
        router.refresh();
      }
    }}>
      {pending ? "Déconnexion…" : "Se déconnecter"}
    </button>
  );
}
