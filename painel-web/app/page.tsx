
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Home() {
  const [resultado, setResultado] = useState("Verificando...");
  
  useEffect(() => {
    async function diagnosticar() {
      try {
        const { data: auth, error: authError } =
          await supabase.auth.getUser();

        if (authError) {
          setResultado("ERRO AUTH: " + authError.message);
          return;
        }

        if (!auth.user) {
          setResultado("Nenhum usuário autenticado.");
          return;
        }

        const { data: perfil, error: perfilError } =
          await supabase
            .from("admin_profiles")
            .select("id, role")
            .eq("id", auth.user.id)
            .maybeSingle();

        setResultado(JSON.stringify({
          usuario: auth.user.email,
          user_id: auth.user.id,
          perfil,
          erro: perfilError?.message ?? null,
          codigo_erro: perfilError?.code ?? null
        }, null, 2));

      } catch (error) {
        setResultado("ERRO: " + String(error));
      }
    }

    diagnosticar();
  }, []);

  return (
    <main style={{
      background: "#111",
      color: "#D8B45C",
      minHeight: "100vh",
      padding: 30,
      fontFamily: "Arial"
    }}>
      <h1>MAGA LOCAL - Diagnóstico</h1>
      <p>Verificação de autenticação administrativa:</p>
      <pre style={{
        color: "white",
        background: "#222",
        padding: 20,
        borderRadius: 8,
        whiteSpace: "pre-wrap",
        overflowWrap: "anywhere"
      }}>
        {resultado}
      </pre>
    </main>
  );
}
