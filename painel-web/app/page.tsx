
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
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        router.replace("/login");
        return;
      }

     
const { data: perfil, error } = await supabase
  .from("admin_profiles")
  .select("id, role")
  .eq("id", data.user.id)
  .maybeSingle();

console.log("USUÁRIO:", data.user.id);
console.log("PERFIL:", perfil);
console.log("ERRO SUPABASE:", error);
console.log("PERFIL ADMIN COMPLETO:", perfil);

if (error) {
  console.error("Erro ao consultar perfil administrativo:", error);
  setVerificando(false);
  return;
}

if (perfil?.role !== "admin") {
  console.error("Perfil sem autorização:", perfil);
  setVerificando(false);
  return;
}


      if (ativo) {
        setEmail(data.user.email || "");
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
        placeItems: "center",
        fontFamily: "Arial"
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
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 12
      }}>
        <div>
          <h1 style={{ color: "#D8B45C" }}>MAGA LOCAL</h1>
          <p style={{ color: "#aaa" }}>CENTRAL DE ENTREGAS</p>
        </div>
        <button onClick={sair} style={{
          padding: 12,
          background: "#D8B45C",
          border: 0,
          borderRadius: 8,
          cursor: "pointer"
        }}>
          Sair
        </button>
      </header>

      <section style={{
        background: "#202020",
        border: "1px solid #444",
        padding: 22,
        borderRadius: 12,
        marginTop: 25
      }}>
        <h2 style={{ color: "#D8B45C" }}>
          Bem-vindo ao MAGA Local!
        </h2>
        <p>Administrador: {email}</p>
        <p style={{ color: "#aaa" }}>
          Sua central administrativa está protegida.
        </p>
      </section>
    </main>
  );
}
