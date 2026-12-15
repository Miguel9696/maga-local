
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

    try {
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email,
          password
        });

      if (loginError || !data.user) {
        setError("Falha no login: " +
          (loginError?.message || "Usuário não encontrado"));
        return;
      }

      const { data: sessao } =
        await supabase.auth.getSession();

      if (!sessao.session) {
        setError("Login realizado, mas a sessão não foi salva.");
        return;
      }

      const { data: perfil, error: perfilError } =
        await supabase
          .from("admin_profiles")
          .select("id, role")
          .eq("id", data.user.id)
          .maybeSingle();

      if (perfilError) {
        setError("Erro ao consultar administrador: " +
          perfilError.message);
        return;
      }

      if (!perfil) {
        setError("Usuário autenticado, mas perfil administrativo não encontrado.");
        return;
      }

      if (perfil.role !== "admin") {
        setError("Perfil encontrado, mas função não autorizada: " +
          String(perfil.role));
        return;
      }

      router.replace("/");
    } catch (err) {
      setError("Erro inesperado: " + String(err));
    } finally {
      setLoading(false);
    }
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
        <h1 style={{ color: "#D8B45C", textAlign: "center" }}>
          MAGA LOCAL
        </h1>

        <p style={{ color: "#aaa", textAlign: "center" }}>
          CENTRAL ADMINISTRATIVA
        </p>

        <label>E-mail</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={campo}
        />

        <label>Senha</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          style={campo}
        />

        {error && (
          <p style={{
            color: "#ff7777",
            overflowWrap: "anywhere"
          }}>
            {error}
          </p>
        )}

        <button disabled={loading} type="submit" style={{
          width: "100%",
          padding: 14,
          marginTop: 20,
          background: "#D8B45C",
          color: "#111",
          border: 0,
          borderRadius: 8,
          fontWeight: "bold"
        }}>
          {loading ? "Verificando..." : "ENTRAR"}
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
