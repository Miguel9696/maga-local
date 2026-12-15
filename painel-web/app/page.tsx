
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type Pedido = {
  id: string;
  source: string;
  customer_name: string | null;
  delivery_address: string;
  status: string;
};

type Entregador = {
  id: string;
  name: string;
  is_online: boolean;
};

export default function Home() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [entregadores, setEntregadores] = useState<Entregador[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarDados() {
    const [pedidosResult, entregadoresResult] = await Promise.all([
      supabase.from("orders").select("*").order("created_at", { ascending: false }),
      supabase.from("couriers").select("*").order("name")
    ]);

    if (pedidosResult.error || entregadoresResult.error) {
      setErro("Não foi possível carregar os dados. Verifique as permissões do banco.");
    } else {
      setPedidos(pedidosResult.data || []);
      setEntregadores(entregadoresResult.data || []);
      setErro("");
    }

    setCarregando(false);
  }

  useEffect(() => {
    carregarDados();

    const canal = supabase
      .channel("maga-local-atualizacoes")
      .on("postgres_changes", {
        event: "*",
        schema: "public",
        table: "orders"
      }, carregarDados)
      .on("postgres_changes", {
        event: "*",
        schema: "public",
        table: "couriers"
      }, carregarDados)
      .subscribe();

    return () => {
      supabase.removeChannel(canal);
    };
  }, []);

  const pendentes = pedidos.filter(p =>
    ["pending", "waiting_courier"].includes(p.status)
  ).length;

  const emEntrega = pedidos.filter(p =>
    ["picked_up", "in_delivery"].includes(p.status)
  ).length;

  const online = entregadores.filter(e => e.is_online).length;

  const card = {
    background: "#202020",
    border: "1px solid #383838",
    borderRadius: 12,
    padding: 20
  };

  return (
    <main style={{
      minHeight: "100vh",
      background: "#111",
      color: "#fff",
      fontFamily: "Arial",
      padding: 24
    }}>
      <header style={{
        borderBottom: "1px solid #444",
        paddingBottom: 20
      }}>
        <h1 style={{ color: "#D8B45C", margin: 0 }}>
          MAGA LOCAL
        </h1>
        <p style={{ color: "#aaa" }}>
          CENTRAL DE ENTREGAS · MANAUS
        </p>
      </header>

      <h2 style={{ color: "#D8B45C" }}>Visão geral</h2>

      {carregando && <p>Carregando dados...</p>}
      {erro && <p style={{ color: "#ff7777" }}>{erro}</p>}

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))",
        gap: 14
      }}>
        {[
          ["Pedidos recebidos", pedidos.length],
          ["Aguardando entregador", pendentes],
          ["Em entrega", emEntrega],
          ["Entregadores online", online]
        ].map(([nome, valor]) => (
          <div key={String(nome)} style={card}>
            <p style={{ color: "#aaa" }}>{nome}</p>
            <h2 style={{ color: "#D8B45C", fontSize: 32 }}>
              {valor}
            </h2>
          </div>
        ))}
      </section>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
        gap: 20,
        marginTop: 25
      }}>
        <div style={card}>
          <h2 style={{ color: "#D8B45C" }}>Pedidos</h2>

          {pedidos.length === 0 && !carregando &&
            <p style={{ color: "#aaa" }}>Nenhum pedido cadastrado.</p>
          }

          {pedidos.map(p => (
            <div key={p.id} style={{
              borderTop: "1px solid #444",
              padding: "14px 0"
            }}>
              <strong>Pedido #{p.id.slice(0, 8)}</strong>
              <p>{p.customer_name || "Cliente não informado"}</p>
              <small style={{ color: "#aaa" }}>
                {p.source} · {p.delivery_address}
              </small>
              <p style={{ color: "#D8B45C" }}>{p.status}</p>
            </div>
          ))}
        </div>

        <div style={card}>
          <h2 style={{ color: "#D8B45C" }}>Entregadores</h2>

          {entregadores.length === 0 && !carregando &&
            <p style={{ color: "#aaa" }}>Nenhum entregador cadastrado.</p>
          }

          {entregadores.map(e => (
            <div key={e.id} style={{
              borderTop: "1px solid #444",
              padding: 14,
              display: "flex",
              justifyContent: "space-between"
            }}>
              <strong>{e.name}</strong>
              <span style={{
                color: e.is_online ? "#55CF8B" : "#999"
              }}>
                {e.is_online ? "Online" : "Offline"}
              </span>
            </div>
          ))}
        </div>
      </section>

      <footer style={{
        color: "#777",
        textAlign: "center",
        marginTop: 35
      }}>
        MAGA LOCAL © 2026
      </footer>
    </main>
  );
}
