
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";

export default function Home() {
  const router = useRouter();
  const [verificando, setVerificando] = useState(true);
  const [email, setEmail] = useState("");

  useEffect(() => {
    let ativo = true;

    async function verificar() {
      const { data: auth, error: authError } =
        await supabase.auth.getUser();

      if (authError || !auth.user) {
        router.replace("/login");
        return;
      }

      const { data: perfil, error } = await supabase
        .from("admin_profiles")
        .select("id, role")
        .eq("id", auth.user.id)
        .maybeSingle();

      if (error) {
        console.error("Erro ao consultar administrador:", error);
        if (ativo) setVerificando(false);
        return;
      }

      if (!perfil || perfil.role !== "admin") {
        router.replace("/login");
        return;
      }

      if (ativo) {
        setEmail(auth.user.email || "");
        setVerificando(false);
      }
    }

    verificar();

    return () => {
      ativo = false;
    };
  }, [router]);

  async function sair() {
    await supabase.auth.signOut();
    router.replace("/login");
  }

  if (verificando) {
    return (
      <main style={{
        background: "#111",
        color: "#D8B45C",
        minHeight: "100vh",
        display: "grid",
        placeItems: "center"
      }}>
        Verificando acesso...
      </main>
    );
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#111",
      color: "white",
      padding: 25,
      fontFamily: "Arial"
    }}>
      <h1 style={{ color: "#D8B45C" }}>MAGA LOCAL</h1>
      <p>CENTRAL DE ENTREGAS</p>
      <p>Administrador: {email}</p>
      <button onClick={sair}>Sair</button>
    </main>
  );
}
