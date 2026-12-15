
const pedidos = [
  { id: "1025", cliente: "Cliente 01", origem: "iFood", endereco: "Zumbi dos Palmares", status: "Aguardando", cor: "#D9A441" },
  { id: "1026", cliente: "Cliente 02", origem: "99Food", endereco: "Cidade Nova", status: "Em preparo", cor: "#E5A93D" },
  { id: "1027", cliente: "Cliente 03", origem: "iFood", endereco: "Aleixo", status: "Em entrega", cor: "#39B878" }
];

const entregadores = [
  { nome: "Carlos", status: "Em entrega" },
  { nome: "João", status: "Disponível" },
  { nome: "Marcos", status: "Offline" }
];

const card = {
  background: "#202020",
  border: "1px solid #383838",
  borderRadius: "12px",
  padding: "20px"
};

export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#111111",
      color: "#f5f5f5",
      fontFamily: "Arial, sans-serif",
      padding: "24px",
      boxSizing: "border-box"
    }}>
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px",
        borderBottom: "1px solid #444",
        paddingBottom: "22px"
      }}>
        <div>
          <h1 style={{ color: "#D8B45C", margin: 0, fontSize: "30px" }}>
            MAGA LOCAL
          </h1>
          <p style={{ color: "#aaa", margin: "6px 0" }}>
            CENTRAL DE ENTREGAS
          </p>
        </div>
        <span style={{
          background: "#263c2e",
          color: "#6bd69b",
          padding: "9px 15px",
          borderRadius: "20px"
        }}>
          ● Sistema operacional
        </span>
      </header>

      <nav style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "12px",
        margin: "24px 0"
      }}>
        {["Visão geral", "Pedidos", "Entregadores", "Mapa", "Histórico"].map(item => (
          <span key={item} style={{
            background: item === "Visão geral" ? "#D8B45C" : "#252525",
            color: item === "Visão geral" ? "#111" : "#ddd",
            padding: "12px 18px",
            borderRadius: "8px",
            fontWeight: "bold"
          }}>
            {item}
          </span>
        ))}
      </nav>

      <h2 style={{ color: "#D8B45C" }}>Visão geral</h2>
      <p style={{ color: "#999" }}>Acompanhe sua operação de delivery.</p>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "15px",
        margin: "22px 0"
      }}>
        {[
          ["Pedidos recebidos", "08"],
          ["Aguardando entregador", "03"],
          ["Em entrega", "02"],
          ["Entregadores online", "04"]
        ].map(([titulo, valor]) => (
          <div key={titulo} style={card}>
            <p style={{ color: "#aaa", margin: 0 }}>{titulo}</p>
            <h2 style={{
              color: "#D8B45C",
              fontSize: "32px",
              marginBottom: 0
            }}>
              {valor}
            </h2>
          </div>
        ))}
      </section>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "20px"
      }}>
        <div style={card}>
          <h2 style={{ color: "#D8B45C", marginTop: 0 }}>
            Pedidos recentes
          </h2>

          {pedidos.map(pedido => (
            <div key={pedido.id} style={{
              borderTop: "1px solid #444",
              padding: "15px 0"
            }}>
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "8px"
              }}>
                <strong>Pedido #{pedido.id}</strong>
                <span style={{
                  color: pedido.cor,
                  fontSize: "12px"
                }}>
                  {pedido.status}
                </span>
              </div>
              <p style={{ color: "#ccc", marginBottom: 4 }}>
                {pedido.cliente} · {pedido.origem}
              </p>
              <small style={{ color: "#999" }}>
                {pedido.endereco}
              </small>
            </div>
          ))}
        </div>

        <div style={card}>
          <h2 style={{ color: "#D8B45C", marginTop: 0 }}>
            Equipe de entregadores
          </h2>

          {entregadores.map(entregador => (
            <div key={entregador.nome} style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid #444",
              padding: "18px 0"
            }}>
              <strong>{entregador.nome}</strong>
              <span style={{
                color: entregador.status === "Disponível"
                  ? "#55CF8B"
                  : entregador.status === "Offline"
                  ? "#999"
                  : "#E5B54C"
              }}>
                {entregador.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section style={{ ...card, marginTop: "20px" }}>
        <h2 style={{ color: "#D8B45C", marginTop: 0 }}>
          Rastreamento de entregadores
        </h2>
        <div style={{
          background: "#292929",
          borderRadius: "10px",
          padding: "30px 15px",
          textAlign: "center"
        }}>
          <p style={{ fontSize: "35px", margin: 0 }}>📍</p>
          <strong>Mapa de entregas</strong>
          <p style={{ color: "#aaa", fontSize: "13px" }}>
            A integração com GPS será adicionada na próxima etapa.
          </p>
        </div>
      </section>

      <footer style={{
        textAlign: "center",
        color: "#777",
        padding: "30px 0"
      }}>
        MAGA LOCAL © 2026 · Central de Entregas
      </footer>
    </main>
  );
}
