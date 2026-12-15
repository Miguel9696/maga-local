
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function entrar(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data, error: loginError } =
      await supabase.auth.signInWithPassword({
        email,
        password
      });

    if (loginError || !data.user) {
      setError("E-mail ou senha inválidos.");
      setLoading(false);
      return;
    }

    const { data: perfil, error: perfilError } =
      await supabase
        .from("admin_profiles")
        .select("role")
        .eq("id", data.user.id)
        .maybeSingle();

    if (perfilError || perfil?.role !== "admin") {
      await supabase.auth.signOut();
      setError("Usuário sem autorização administrativa.");
      setLoading(false);
      return;
    }

    router.replace("/");
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#111",
      color: "white",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
      fontFamily: "Arial"
    }}>
      <form onSubmit={entrar} style={{
        background: "#202020",
        border: "1px solid #D8B45C",
        borderRadius: 18,
        padding: 30,
        width: "100%",
        maxWidth: 390
      }}>
        <h1 style={{
          color: "#D8B45C",
          textAlign: "center",
          fontSize: 30
        }}>
          MAGA LOCAL
        </h1>

        <p style={{
          color: "#aaa",
          textAlign: "center"
        }}>
          CENTRAL ADMINISTRATIVA
        </p>

        <label>E-mail</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={campo}
          placeholder="Seu e-mail"
        />

        <label>Senha</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={campo}
          placeholder="Sua senha"
        />

        {error && (
          <p style={{ color: "#ff7777" }}>{error}</p>
        )}

        <button
          disabled={loading}
          type="submit"
          style={{
            width: "100%",
            padding: 14,
            marginTop: 20,
            background: "#D8B45C",
            color: "#111",
            border: 0,
            borderRadius: 8,
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          {loading ? "Entrando..." : "ENTRAR"}
        </button>
      </form>
    </main>
  );
}

const campo: React.CSSProperties = {
  display: "block",
  width: "100%",
  boxSizing: "border-box",
  padding: 13,
  margin: "9px 0 20px",
  background: "#333",
  color: "white",
  border: "1px solid #555",
  borderRadius: 8
};
