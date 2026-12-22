"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LoginForm({ initialEmail }: { initialEmail: string }) {
  const router = useRouter();
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState("");
  const [failure, setFailure] = useState("");
  const [pending, setPending] = useState(false);

  return (
    <form className="admin-login-form" onSubmit={async (event) => {
      event.preventDefault();
      setFailure("");
      setPending(true);
      try {
        const response = await fetch("/api/admin/session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const result = await response.json() as { message?: string };
        if (!response.ok) {
          setFailure(result.message ?? "La connexion a échoué. Réessayez.");
          return;
        }
        router.replace("/admin/devis");
        router.refresh();
      } catch {
        setFailure("La connexion n’a pas abouti. Vérifiez votre connexion puis réessayez.");
      } finally {
        setPending(false);
      }
    }}>
      <div>
        <label htmlFor="admin-email">Adresse e-mail</label>
        <input
          id="admin-email"
          name="email"
          type="email"
          autoComplete="username"
          autoCapitalize="none"
          maxLength={120}
          required
          value={email}
          onChange={(event) => setEmail(event.currentTarget.value)}
        />
      </div>
      <div>
        <label htmlFor="admin-password">Mot de passe</label>
        <input
          id="admin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          maxLength={128}
          required
          value={password}
          onChange={(event) => setPassword(event.currentTarget.value)}
        />
      </div>
      {failure && <p className="admin-form-error" role="alert">{failure}</p>}
      <button className="admin-submit" type="submit" disabled={pending}>
        {pending ? "Connexion en cours…" : "Se connecter"}
      </button>
    </form>
  );
}
